import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { appendFileSync, cpSync, mkdtempSync, rmSync } from "node:fs";
import { devNull, tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { type TestContext, test } from "node:test";
import { pathToFileURL } from "node:url";

const repo = resolve(import.meta.dirname, "..");
const cli = join(repo, "node_modules", "@earendil-works", "pi-roam", "dist", "pi-roam.js");
const id = "refined.appearance";

interface Plugin {
	name: string;
	switch: { on: boolean };
	state: string;
}

function sandbox(t: TestContext) {
	const temp = mkdtempSync(join(tmpdir(), "pi-ui-themes-"));
	const dir = join(temp, "pi");
	const source = join(temp, "UI Themes 界面主题");
	const env = { ...process.env };
	function pi(...args: string[]) {
		const result = spawnSync(process.execPath, [cli, ...args, "--dir", dir], {
			cwd: repo,
			env,
			timeout: 90_000,
			encoding: "utf8",
		});
		if (result.error) throw result.error;
		// The start command prints a private sign-in link. Keep it out of CI logs.
		assert.equal(
			result.status,
			0,
			`${args.join(" ")} failed. ${(result.stderr || (args[0] === "plugin" ? result.stdout : "")).slice(-600)}`,
		);
		return result.stdout;
	}
	const plugin = (): Plugin | undefined =>
		JSON.parse(pi("plugin", "list", "--json")).plugins.find((row: Plugin) => row.name === id);
	const loaded = () => {
		const item = plugin();
		assert.equal(item?.state, "loaded");
		assert.equal(item.switch.on, true);
	};
	t.after(() => {
		pi("stop");
		rmSync(temp, { recursive: true, force: true });
	});
	// Keep Pi's own built-in plugins out of both the folder and the test Git repository.
	cpSync(repo, source, {
		recursive: true,
		filter: (path) => ![".git", "node_modules", ".env", ".npmrc"].includes(basename(path)),
	});
	return { pi, source, plugin, loaded, env };
}

test("a fresh Pi can install, disable, re-enable, remove and reinstall this folder", (t) => {
	const { pi, source, plugin, loaded } = sandbox(t);
	pi("start", "--port", "0");
	assert.equal(plugin(), undefined);
	pi("plugin", "install", source, "--yes");
	loaded();
	pi("plugin", "off", id);
	assert.equal(plugin()?.switch.on, false);
	pi("plugin", "on", id);
	loaded();
	pi("plugin", "remove", source);
	assert.equal(plugin(), undefined);
	pi("plugin", "install", source, "--yes");
	loaded();
	pi("plugin", "remove", source);
	assert.equal(plugin(), undefined);
});

test("Pi offers changes only after stable moves and waits for the owner to update", (t) => {
	const { pi, source, loaded, env } = sandbox(t);
	// Serve two revisions from a disposable Git repo. Neither Pi nor Git needs a public test release.
	const url = "https://git.example.invalid/test/ui-themes";
	Object.assign(env, {
		GIT_CONFIG_GLOBAL: devNull,
		GIT_CONFIG_COUNT: "1",
		GIT_CONFIG_KEY_0: `url.${pathToFileURL(source).href}.insteadOf`,
		GIT_CONFIG_VALUE_0: url,
	});
	function git(...args: string[]) {
		return execFileSync("git", args, { cwd: source, env, encoding: "utf8" }).trim();
	}
	function check(commit: string, kind: "current" | "available") {
		const { sources } = JSON.parse(pi("plugin", "check-updates", "--json"));
		assert.equal(sources.length, 1);
		const [row] = sources;
		assert.deepEqual(row.plugins, [id]);
		assert.equal(row.state.kind, "ready");
		assert.equal(row.pinned, false);
		assert.deepEqual(row.running.ref, { kind: "branch", name: "stable" });
		assert.equal(row.running.commit, commit);
		assert.equal(row.update.result.kind, kind);
		loaded();
		return row;
	}
	git("init", "--quiet", "--initial-branch=main");
	git("config", "user.name", "Plugin test");
	git("config", "user.email", "test@example.invalid");
	git("add", ".");
	git("commit", "--quiet", "-m", "First release");
	const first = git("rev-parse", "HEAD");
	git("branch", "stable");
	pi("start", "--port", "0");
	pi("plugin", "install", `${url}.git@stable`, "--yes");
	const changelog = join(source, "CHANGELOG.md");
	appendFileSync(changelog, "\nTest release\n");
	git("commit", "--quiet", "-am", "Next release");
	const next = git("rev-parse", "HEAD");
	check(first, "current");
	git("push", "--quiet", ".", "HEAD:refs/heads/stable");
	const offer = check(first, "available");
	assert.equal(offer.update.result.to.commit, next);
	pi("plugin", "update", offer.source);
	check(next, "current");
});
