// Writes `themes.ts` from the Lumis themes package (a dev dependency): of each theme only the colors the page uses.
// Run after changing the version of @lumis-sh/themes: `npm run themes`.
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const source = new URL("node_modules/@lumis-sh/themes/", root);
const { version } = JSON.parse(readFileSync(new URL("package.json", source), "utf8"));

/** Backgrounds of the themes that leave theirs to the terminal: their own palettes' (Solarized's base03 and base3). */
const BACKGROUNDS = {
	neosolarized: "#002b36",
	neosolarized2_dark: "#002b36",
	neosolarized2_light: "#fdf6e3",
	solarized_osaka_dark: "#001419",
	solarized_osaka_light: "#fdf6e3",
};

/** Neovim's own diff and message colors: a theme that sets none shows these, so they say nothing of the theme. */
const NEOVIM_DEFAULTS = new Set([
	"#ffc0b9",
	"#b3f6c0",
	"#fce094",
	"#8cf8f7",
	"#a6dbff",
	"#590008",
	"#005523",
	"#6b5300",
	"#007373",
	"#004c73",
]);

/** Words of the ids that a capital alone doesn't write as their themes do. */
const WORDS = {
	github: "GitHub",
	vscode: "VS Code",
	mfd: "MFD",
	hc: "High Contrast",
	tokyonight: "Tokyo Night",
	rosepine: "Rosé Pine",
	roseprime: "Rosé Prime",
	onedark: "One Dark",
	onedarkpro: "One Dark Pro",
	onelight: "One Light",
	onenord: "OneNord",
	oldworld: "Old World",
	papercolor: "PaperColor",
	neosolarized: "NeoSolarized",
	neosolarized2: "NeoSolarized 2",
	flir: "FLIR",
	bh: "BH",
	rh: "RH",
	gbl: "GBL",
	hud: "HUD",
	nvg: "NVG",
	oled: "OLED",
	wwdc: "WWDC",
	palenightfall: "Palenightfall",
};

const channels = (hex) => [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));

/** A color's hue in degrees and its colorfulness (0 to 1). */
function hueOf(hex) {
	const [r, g, b] = channels(hex);
	const most = Math.max(r, g, b);
	const span = most - Math.min(r, g, b);
	if (span === 0) return { hue: 0, chroma: 0 };
	const sector = most === r ? ((g - b) / span) % 6 : most === g ? (b - r) / span + 2 : (r - g) / span + 4;
	return { hue: (sector * 60 + 360) % 360, chroma: span / 255 };
}

const away = (a, b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));

/** The theme's own color nearest `hue`, or `fallback` where it has none near (a monochrome theme). */
function nearest(colors, hue, within, fallback) {
	let best;
	for (const hex of colors) {
		const color = hueOf(hex);
		const distance = away(color.hue, hue);
		if (color.chroma < 0.22 || distance > within) continue;
		if (best === undefined || distance < best.distance) best = { hex, distance };
	}
	return best?.hex ?? fallback;
}

/** The theme's signature color, for buttons, links and selection: a colorful one that doesn't read as an error. */
function accentOf(candidates, blue) {
	return (
		candidates.find((hex) => {
			const { hue, chroma } = hueOf(hex);
			return chroma >= 0.2 && away(hue, 5) > 22;
		}) ?? blue
	);
}

const lines = [];
for (const file of readdirSync(new URL("dist/json/", source)).sort()) {
	const theme = JSON.parse(readFileSync(new URL(`dist/json/${file}`, source), "utf8"));
	const at = (...keys) => {
		for (const key of keys) {
			const color = theme.highlights[key]?.fg;
			if (color !== undefined) return color.toLowerCase();
		}
		throw new Error(`${theme.name}: no color for ${keys.join(", ")}`);
	};
	const background = theme.highlights.normal.bg ?? BACKGROUNDS[theme.name];
	if (background === undefined) throw new Error(`${theme.name}: no background; add it to BACKGROUNDS`);
	const dark = theme.appearance === "dark";
	const syntax = [
		at("comment"),
		at("keyword"),
		at("function"),
		at("string"),
		at("number"),
		at("type", "type.builtin"),
		at("variable", "variable.member", "property", "normal"),
		at("punctuation.bracket"),
	];
	const statuses = ["constant", "comment.error", "comment.warning", "comment.note", "diff.plus", "diff.minus"];
	const own = [
		...syntax.slice(1, 7),
		...statuses.flatMap((key) => theme.highlights[key]?.fg?.toLowerCase() ?? []),
	].filter((color) => !NEOVIM_DEFAULTS.has(color));
	const red = nearest(own, 0, 28, dark ? "#f0716b" : "#c4322e");
	const yellow = nearest(own, 42, 24, dark ? "#e0af68" : "#8f5e15");
	const green = nearest(own, 125, 50, dark ? "#8cc265" : "#3f7a2e");
	const blue = nearest(own, 212, 32, dark ? "#6cb6e8" : "#2f6fb0");
	const accent = accentOf([syntax[1], syntax[2], syntax[4], syntax[5], syntax[3]], blue);
	const label = theme.name
		.split("_")
		.map((word) => WORDS[word] ?? word[0].toUpperCase() + word.slice(1))
		.join(" ");
	const colors = [background.toLowerCase(), at("normal"), ...syntax, accent, red, yellow, green, blue];
	for (const color of colors)
		if (!/^#[0-9a-f]{6}$/.test(color)) throw new Error(`${theme.name}: ${color} is no #rrggbb`);
	lines.push(`${theme.name}|${label}|${theme.appearance}|${colors.map((color) => color.slice(1)).join(" ")}`);
}

writeFileSync(
	new URL("themes.ts", root),
	`// Written by scripts/build-themes.mjs from @lumis-sh/themes ${version}: change that and run \`npm run themes\`.
// The themes' authors and licenses: licenses/NOTICE.md.

/** A theme per line: its id, name, appearance and colors, in the order \`palette.ts\` reads them. */
export const THEME_LINES = \`${lines.join("\n")}\`;
`,
);
rmSync(new URL("licenses/", root), { recursive: true, force: true });
cpSync(new URL("dist/licenses/", source), new URL("licenses/licenses/", root), { recursive: true });
cpSync(new URL("dist/NOTICE.md", source), new URL("licenses/NOTICE.md", root));
cpSync(new URL("LICENSE", source), new URL("licenses/LICENSE-lumis", root));
console.log(`${lines.length} themes of @lumis-sh/themes ${version}`);
