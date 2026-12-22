// Maintainer command. Never run by Pi or by the plugin.
import { execFileSync } from "node:child_process";

const run = (command, ...args) => execFileSync(command, args, { encoding: "utf8" }).trim();
const git = (...args) => run("git", ...args);
const repo = "nufegia/pi-roam-ui-themes";
const remote = "origin";
const {
	tagName: tag,
	isDraft,
	isPrerelease,
} = JSON.parse(run("gh", "release", "view", "--repo", repo, "--json", "tagName,isDraft,isPrerelease"));

if (isDraft !== false || isPrerelease !== false || !/^v\d+\.\d+\.\d+$/.test(tag))
	throw new Error("Expected a published stable version.");
for (const args of [[], ["--push"]]) {
	const url = git("remote", "get-url", ...args, remote).replace(/\.git$/, "");
	if (![`https://github.com/${repo}`, `git@github.com:${repo}`, `ssh://git@github.com/${repo}`].includes(url)) {
		throw new Error(`Use a checkout of ${repo} with origin pointing to that repository.`);
	}
}

git(
	"fetch",
	"--no-tags",
	remote,
	`refs/tags/${tag}:refs/tags/${tag}`,
	"refs/heads/main:refs/remotes/origin/main",
	"refs/heads/stable:refs/remotes/origin/stable",
);
const commit = git("rev-parse", `refs/tags/${tag}^{commit}`);
const manifest = JSON.parse(git("show", `${commit}:plugin.json`));
if (manifest.name !== "refined.appearance" || `v${manifest.version}` !== tag) {
	throw new Error("The release tag and plugin manifest disagree.");
}
git("merge-base", "--is-ancestor", "origin/stable", commit);
git("merge-base", "--is-ancestor", commit, "origin/main");
if (git("rev-parse", "origin/stable") !== commit) {
	git("push", remote, `${commit}:refs/heads/stable`);
}
if (git("ls-remote", remote, "refs/heads/stable").split("\t")[0] !== commit) {
	throw new Error("The stable branch does not match the release.");
}
console.log(`stable matches ${tag} at ${commit}`);
