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

it("keeps code readable on a diff's lines and marked words, added and removed lines apart", () => {
	const code = ["comment", "punctuation", "keyword", "function", "string", "number", "type", "variable"];
	const poor: string[] = [];
	for (const theme of THEMES) {
		const tokens = tokensOf(theme);
		const check = (text: string, surface: string, least: number) => {
			const ratio = contrast(tokens[text] ?? "", tokens[surface] ?? "");
			if (!(ratio >= least)) poor.push(`${theme.id}: ${text} on ${surface} ${ratio.toFixed(2)}`);
		};
		for (const side of ["positive", "negative"]) {
			const line = `background-fill-secondary-${side}`;
			for (const name of code) {
				check(`text-code-${name}`, line, 3);
				check(`text-code-${name}`, `${line}-active`, 3);
			}
			check("text-code", line, 4.5);
			check("text-secondary", line, 4.5);
			check(`text-${side}`, line, 4.5);
			if (tokens[line] === tokens[`${line}-active`]) poor.push(`${theme.id}: ${side} words aren't marked`);
		}
		const [added, removed] = ["positive", "negative"].map(
			(side) => tokens[`background-fill-secondary-${side}`] ?? "",
		);
		if (added === undefined || removed === undefined || apart(added, removed) < 12)
			poor.push(`${theme.id}: added ${added} like removed ${removed}`);
	}
	assert.deepEqual(poor, []);
});

/** How far apart two colors are in RGB. */
function apart(a: string, b: string): number {
	const channels = (hex: string) => [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));
	const other = channels(b);
	return Math.hypot(...channels(a).map((channel, at) => channel - (other[at] ?? 0)));
}
