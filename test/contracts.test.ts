import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { checkValue } from "@earendil-works/pi-roam/v1";
import { messages, pluginTitles } from "../messages.ts";
import { refined } from "../plugin.ts";
import { Density, densities, Look, palettes, Width, widths } from "../preferences.ts";

const read = (name: string) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
const manifest = JSON.parse(read("plugin.json"));
const pkg = JSON.parse(read("package.json"));
const locales = ["de", "en", "es", "fr", "ja", "ko", "zh-Hans", "zh-Hant"];
const english = messages.translations.find(({ locale }) => locale === "en")!.messages;
const choices = [palettes, densities, widths, ["system", "light", "dark"]] as const;

test("the plugin identity and public metadata agree", () => {
	assert.equal(refined.name, "refined.appearance");
	assert.equal(manifest.name, refined.name);
	assert.equal(manifest.version, pkg.version);
	assert.equal(manifest.title, english.pluginTitle);
	assert.equal(manifest.description, pkg.description);
	assert.match(manifest.description, /Pi Roam/);
	assert.doesNotMatch(manifest.description, /\p{Script=Han}|\p{Script=Kana}|\p{Script=Hangul}/u);
	assert.equal(pkg.license, "MIT");
	assert.ok(read("LICENSE").startsWith("MIT License"));
	assert.ok(read("CHANGELOG.md").includes(`[${manifest.version}]`));
});

test("all eight languages include every message and distinct option labels", () => {
	assert.deepEqual(messages.translations.map(({ locale }) => locale).sort(), locales);
	for (const { locale, messages: copy } of messages.translations) {
		assert.deepEqual(Object.keys(copy).sort(), Object.keys(english).sort(), locale);
		for (const [key, value] of Object.entries(copy)) {
			assert.ok(typeof value === "string" && value.trim().length > 0, `${locale}.${key}`);
		}
		for (const group of choices) {
			const labels = group.map((key) => copy[key]);
			assert.ok(labels.every(Boolean), locale);
			assert.equal(new Set(labels).size, group.length, locale);
		}
		assert.equal(copy.previous, "Roam Refined");
		if (locale !== "en") {
			for (const key of ["title", "open", "pluginTitle"] as const) {
				assert.notEqual(copy[key], english[key], `${locale}.${key}`);
			}
		}
	}
});

test("the manager localizes only the title and falls back to the English description", () => {
	assert.deepEqual(
		pluginTitles.map(({ locale }) => locale).sort(),
		locales.filter((id) => id !== "en"),
	);
	for (const entry of pluginTitles) {
		const translation = messages.translations.find(({ locale }) => locale === entry.locale);
		assert.deepEqual(entry.plugins, { [refined.name]: { title: translation?.messages.pluginTitle } });
	}
	const chinese = messages.translations.find(({ locale }) => locale === "zh-Hans")!.messages;
	assert.equal(chinese.title, "界面主题");
	assert.equal(chinese.open, "调整界面主题");
});

test("saved preferences stay compatible with existing installations", () => {
	const prefs = [
		[Look, "palette", "initial", ["initial", "jade", "clay", "graphite", "original"]],
		[Density, "density", "relaxed", ["relaxed", "compact"]],
		[Width, "width", "standard", ["standard", "narrow", "wide"]],
	] as const;
	for (const [entry, key, initial, accepted] of prefs) {
		assert.equal(entry.name, `refined.appearance.${key}`);
		assert.equal(entry.version, 1);
		assert.equal(entry.default, initial);
		for (const value of accepted) assert.equal(checkValue(entry.schema, value), undefined);
		for (const value of [null, "", "unknown", 1, {}]) assert.ok(checkValue(entry.schema, value));
	}
});

test("all guides link to files in the repository", () => {
	const root = new URL("../", import.meta.url);
	for (const name of ["README.md", ".github/README.md", "README.zh-CN.md", "CONTRIBUTING.md"]) {
		const page = new URL(name, root);
		const markdown = read(name);
		assert.ok(markdown.startsWith("# "));
		for (const match of markdown.matchAll(/\]\(([^)]+)\)/g)) {
			const [file] = match[1].split("#");
			if (!file || file.startsWith("https://")) continue;
			const target = new URL(file, page);
			assert.ok(target.href.startsWith(root.href), `${name} → ${file}`);
			assert.ok(readFileSync(fileURLToPath(target)).length > 0, `${name} → ${file}`);
		}
	}
});

test("the in-app guide works without HTML or embedded images", () => {
	assert.doesNotMatch(read("README.md"), /<\/?[a-z][^>]*>|!\[|\*\*/i);
});
