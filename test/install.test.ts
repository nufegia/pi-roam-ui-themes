import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { test } from "node:test";

const repo = resolve(import.meta.dirname, "..");
const cli = join(repo, "node_modules", "@earendil-works", "pi-roam", "dist", "pi-roam.js");
const id = "refined.appearance";

interface Plugin {
	name: string;
	switch: { on: boolean };
	state: string;
}

test("a fresh Pi can install, disable, re-enable, remove and reinstall this folder", () => {
	const temp = mkdtempSync(join(tmpdir(), "pi-ui-themes-"));
	const dir = join(temp, "pi");
	const source = join(temp, "UI Themes 界面主题");
	function pi(...args: string[]) {
		const result = spawnSync(process.execPath, [cli, ...args, "--dir", dir], {
			cwd: repo,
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
	try {
		// Keep the plugin source separate from the CLI's own built-in plugins in node_modules.
		cpSync(repo, source, {
			recursive: true,
			filter: (path) => ![".git", "node_modules", ".env", ".npmrc"].includes(basename(path)),
		});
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
	} finally {
		pi("stop");
		rmSync(temp, { recursive: true, force: true });
	}
});
