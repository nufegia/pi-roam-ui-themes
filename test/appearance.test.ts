import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { palettes } from "../preferences.ts";

const root = new URL("../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");
const tints = read("palette.module.css");

function luminance(hex: string) {
	const channels = [1, 3, 5].map((start) => {
		const value = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
		return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
	});
	return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

const pairs = [
	["ink", "paper"],
	["ink", "bubble"],
	["dim", "paper"],
	["dim", "rail"],
	["dim", "choice"],
	["dim", "bubble"],
	["strong", "choice"],
	["on-accent", "accent"],
	["accent", "paper"],
] as const;

for (const palette of palettes) {
	if (palette === "original") continue;
	test(`${palette} text and control colors reach 4.5:1 in both modes`, () => {
		const block = tints.split(`[data-refined-sample="${palette}"]`)[1]?.split("}")[0];
		assert.ok(block, `Missing palette ${palette}`);
		const declarations = [...block.matchAll(/--rr-([a-z-]+):\s*light-dark\((#[\da-f]{6}),\s*(#[\da-f]{6})\)/gi)];
		for (const [index, mode] of ["light", "dark"].entries()) {
			const colors = new Map(declarations.map((match) => [match[1], luminance(match[index + 2])]));
			for (const [foreground, background] of pairs) {
				const a = colors.get(foreground);
				const b = colors.get(background);
				assert.ok(a !== undefined && b !== undefined, `${mode} missing ${foreground} or ${background}`);
				const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
				assert.ok(ratio >= 4.5, `${mode} ${foreground} on ${background} is ${ratio.toFixed(2)}:1`);
			}
		}
	});
}

test("styles keep Pi’s typefaces and load only local assets", () => {
	for (const file of readdirSync(root).filter((name) => name.endsWith(".css"))) {
		const css = read(file);
		assert.doesNotMatch(css, /@font-face|@import\b/i, file);
		for (const match of css.matchAll(/\bfont(?:-family)?\s*:\s*([^;}]+)/gi)) {
			assert.match(match[1].trim(), /^(?:inherit|var\(--semantic-typography-[\w-]+\))$/, file);
		}
		for (const match of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
			assert.match(match[1], /^\.\/[\w.-]+\.svg$/, file);
			assert.ok(read(match[1]).includes("<svg"));
		}
	}
});

test("Home layout leaves onboarding and Original untouched", () => {
	const css = read("home.module.css");
	assert.ok(read("web.tsx").includes('import "./home.module.css"'));
	const selectors = css.match(/^[ \t]*[^@\s][^{}\n]*\{/gm) ?? [];
	assert.ok(selectors.length > 0);
	for (const selector of selectors) {
		assert.ok(selector.trim().startsWith(":root[data-refined] [data-home-back]"), selector);
	}
	assert.ok(css.includes('[data-act="models"][data-act-panel]:has(> [data-home-radius])'));
});
