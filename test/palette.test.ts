// Every theme makes tokens that read: text on the canvas and on fills, words on strong fills.
import assert from "node:assert/strict";
import { it } from "node:test";
import { contrast, sheetOf, THEMES, themeFor, tokensOf } from "../palette.ts";

it("has the themes, each id once", () => {
	assert.ok(THEMES.length > 200, `${THEMES.length} themes`);
	assert.equal(new Set(THEMES.map((theme) => theme.id)).size, THEMES.length);
});

it("keeps every theme's text readable", () => {
	const pairs = [
		["text-primary", "background-canvas"],
		["text-primary", "background-fill-secondary"],
		["text-secondary", "background-canvas"],
		["text-secondary", "background-surface"],
		["text-secondary", "background-fill-secondary"],
		["text-link", "background-canvas"],
		["text-negative", "background-canvas"],
		["text-on-primary-fill", "background-fill-primary"],
		["text-on-primary-fill", "background-fill-primary-hover"],
		["text-on-primary-fill", "background-fill-primary-active"],
		["text-on-primary-fill", "background-fill-primary-negative"],
		["text-on-secondary-fill-warning", "background-fill-secondary-warning"],
	] as const;
	const poor: string[] = [];
	for (const theme of THEMES) {
		const tokens = tokensOf(theme);
		for (const [text, surface] of pairs) {
			const ratio = contrast(tokens[text] ?? "", tokens[surface] ?? "");
			if (!(ratio >= 4.5)) poor.push(`${theme.id}: ${text} on ${surface} ${ratio.toFixed(2)}`);
		}
		for (const [name, color] of Object.entries(tokens))
			assert.match(color, /^#[0-9a-f]{6,8}$/, `${theme.id} ${name}`);
	}
	assert.deepEqual(poor, []);
});

it("shows a theme only in its appearance, and nothing for Pi's own colors", () => {
	assert.equal(sheetOf({ light: "", dark: "" }), "");
	assert.equal(themeFor("light", "dracula"), undefined);
	assert.equal(sheetOf({ light: "dracula", dark: "gone" }), "");
	const sheet = sheetOf({ light: "", dark: "dracula" });
	assert.match(sheet, /\[data-color-scheme="dark"\]\{[^}]*--semantic-color-background-canvas:#282a36/);
	assert.doesNotMatch(sheet, /light/);
});
