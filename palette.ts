// The themes, read from the generated lines, and the page's design tokens made from one theme's colors.

import { THEME_LINES } from "./themes.ts";

/** Which of the page's two looks a theme is for. */
export type Appearance = "light" | "dark";

/** A theme's colors, each `#rrggbb`. */
const COLORS = [
	"background",
	"foreground",
	"comment",
	"keyword",
	"function",
	"string",
	"number",
	"type",
	"variable",
	"punctuation",
	"accent",
	"red",
	"yellow",
	"green",
	"blue",
] as const;

export type LumisTheme = {
	readonly id: string;
	readonly label: string;
	readonly appearance: Appearance;
	readonly colors: Readonly<Record<(typeof COLORS)[number], string>>;
};

function readTheme(line: string): LumisTheme {
	const [id = "", label = "", appearance, colors = ""] = line.split("|");
	const hexes = colors.split(" ");
	return {
		id,
		label,
		appearance: appearance === "light" ? "light" : "dark",
		// The generator writes every color of every theme, in `COLORS`' order.
		colors: Object.fromEntries(COLORS.map((name, at) => [name, `#${hexes[at]}`])) as LumisTheme["colors"],
	};
}

/** Every theme, by id's order. */
export const THEMES: readonly LumisTheme[] = THEME_LINES.split("\n").map(readTheme);

const BY_ID = new Map(THEMES.map((theme) => [theme.id, theme]));

/** The theme `id` names for `appearance`; `undefined` for Pi's own colors ("") and an id no theme here has. */
export function themeFor(appearance: Appearance, id: string): LumisTheme | undefined {
	const theme = BY_ID.get(id);
	return theme?.appearance === appearance ? theme : undefined;
}

type Rgb = readonly [number, number, number];

const rgbOf = (hex: string): Rgb => {
	const value = Number.parseInt(hex.slice(1), 16);
	return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
};

/** `share` of `other` mixed into `color`. */
export function mix(color: string, other: string, share: number): string {
	const to = rgbOf(other);
	const mixed = rgbOf(color).map((channel, at) => Math.round(channel + ((to[at] ?? 0) - channel) * share));
	return `#${mixed.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

function luminance(hex: string): number {
	const [r, g, b] = rgbOf(hex).map((channel) => {
		const part = channel / 255;
		return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
	}) as [number, number, number];
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** The WCAG contrast of two colors, 1 to 21. */
export function contrast(a: string, b: string): number {
	const [x, y] = [luminance(a), luminance(b)];
	return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

const WHITE = "#ffffff";
const BLACK = "#000000";

/** `color`, moved toward white or black only as far as it takes to read on `surface` at `ratio`. */
export function readable(color: string, surface: string, ratio: number): string {
	const end = contrast(WHITE, surface) >= contrast(BLACK, surface) ? WHITE : BLACK;
	for (let share = 0; share < 1; share += 0.04) {
		const moved = mix(color, end, share);
		if (contrast(moved, surface) >= ratio) return moved;
	}
	return end;
}

/** `color` at its hue's full strength: its strongest channel at 255. */
function vivid(color: string): string {
	const channels = rgbOf(color);
	const most = Math.max(...channels, 1);
	return `#${channels
		.map((channel) =>
			Math.round((channel / most) * 255)
				.toString(16)
				.padStart(2, "0"),
		)
		.join("")}`;
}

/** `surface`, lightened until a hue shows on it: a nearly black theme's fills are too dark for one. */
function tintable(surface: string, least: number): string {
	for (let share = 0; share < 1; share += 0.01) {
		const lighter = mix(surface, WHITE, share);
		if (luminance(lighter) >= least) return lighter;
	}
	return surface;
}

/**
 * `canvas` tinted with `color`, no brighter (on a dark canvas) or darker (on a light one) than `limit`: what reads on
 * `limit` reads on the tint, whatever its hue.
 */
function tint(canvas: string, color: string, limit: string, strength: number): string {
	const most = luminance(limit);
	if (most >= luminance(canvas)) {
		const strong = mix(canvas, color, 0.45);
		for (let share = 0; share < 1; share += 0.02) {
			const tinted = mix(strong, BLACK, share);
			if (luminance(tinted) <= most) return tinted;
		}
		return canvas;
	}
	// The hue at its strongest, so little of it shows; no more than `strength`, or a light green would outshine a red.
	const bright = vivid(color);
	let tinted = canvas;
	for (let share = 0; share <= strength; share += 0.01) {
		const next = mix(canvas, bright, share);
		if (luminance(next) < most) break;
		tinted = next;
	}
	return tinted;
}

/** Body text's least contrast, and that of large shapes, borders and code colors (WCAG AA). */
const TEXT = 4.5;
const SHAPE = 3;

const alpha = (hex: string, share: number) =>
	`${hex}${Math.round(share * 255)
		.toString(16)
		.padStart(2, "0")}`;

/** The page's color tokens (`--semantic-color-<name>`) for `theme`. */
export function tokensOf(theme: LumisTheme): Readonly<Record<string, string>> {
	const { colors } = theme;
	const { background: canvas, foreground } = colors;
	const step = (share: number) => mix(canvas, foreground, share);
	// Text stands on the canvas and on fills: what reads on the strongest resting fill reads on both.
	const fill = step(0.09);
	// A tint's limits: a diff's lines, and the marked words in them.
	const line = tintable(fill, 0.013);
	const marked = tintable(step(0.16), 0.024);
	const text = readable(foreground, line, TEXT);
	const muted = readable(mix(text, canvas, 0.28), line, TEXT);
	// One color writes on every strong fill (the page has one token for it), so the fills are made to carry it.
	const onFill = theme.appearance === "dark" ? mix(canvas, BLACK, 0.6) : mix(canvas, WHITE, 0.7);
	// Code also stands on the marked words, the strongest tint.
	const code = (color: string) => readable(color, marked, SHAPE);

	const tokens: Record<string, string> = {
		"background-canvas": canvas,
		"background-surface": step(0.04),
		"background-activity": alpha(foreground, 0.05),
		"background-skeleton": step(0.14),
		"background-fill-secondary": fill,
		"background-fill-secondary-hover": step(0.13),
		"background-fill-secondary-active": step(0.18),
		"background-fill-inverse": text,
		"background-fill-inverse-hover": mix(text, canvas, 0.1),
		"background-fill-inverse-active": mix(text, canvas, 0.2),
		"background-fill-ghost-neutral-hover": alpha(foreground, 0.08),
		"background-fill-ghost-neutral-active": alpha(foreground, 0.14),
		"background-switch": readable(step(0.4), canvas, SHAPE),
		"background-switch-knob": onFill,
		"border-edge": alpha(foreground, 0.12),
		"border-primary": readable(step(0.4), canvas, SHAPE),
		"border-secondary": step(0.17),
		"text-primary": text,
		"text-secondary": muted,
		"text-on-secondary-fill": text,
		"text-on-inverse-fill": canvas,
		"text-on-primary-fill": onFill,
		"icon-on-selected-fill": onFill,
		"text-code": code(text),
		"text-code-comment": code(colors.comment),
		"text-code-punctuation": code(colors.punctuation),
		"text-code-keyword": code(colors.keyword),
		"text-code-function": code(colors.function),
		"text-code-string": code(colors.string),
		"text-code-number": code(colors.number),
		"text-code-type": code(colors.type),
		"text-code-variable": code(colors.variable),
	};

	/** A strong fill named `name` with its hover and press, dark or light enough for `onFill`. */
	const strong = (name: string, color: string) => {
		const base = readable(color, onFill, TEXT);
		tokens[`background-${name}`] = base;
		tokens[`background-${name}-hover`] = readable(mix(base, foreground, 0.12), onFill, TEXT);
		tokens[`background-${name}-active`] = readable(mix(base, foreground, 0.22), onFill, TEXT);
	};
	/** The tokens of one meaning (an error, a warning), in its color. */
	const meaning = (name: string, color: string) => {
		const soft = tint(canvas, color, line, 0.17);
		strong(`fill-primary-${name}`, color);
		tokens[`background-fill-secondary-${name}`] = soft;
		tokens[`background-fill-secondary-${name}-hover`] = tint(canvas, color, mix(line, marked, 0.5), 0.24);
		tokens[`background-fill-secondary-${name}-active`] = tint(canvas, color, marked, 0.32);
		tokens[`background-fill-ghost-${name}-hover`] = alpha(color, 0.1);
		tokens[`background-fill-ghost-${name}-active`] = alpha(color, 0.18);
		tokens[`border-${name}`] = readable(color, canvas, SHAPE);
		tokens[`text-${name}`] = readable(color, line, TEXT);
		tokens[`text-on-secondary-fill-${name}`] = readable(color, soft, TEXT);
	};
	meaning("information", colors.accent);
	meaning("negative", colors.red);
	meaning("warning", colors.yellow);
	meaning("positive", colors.green);
	strong("fill-primary", colors.accent);
	strong("fill-selected", colors.accent);
	strong("fill-primary-neutral", muted);

	tokens["background-fill-ghost-hover"] = alpha(colors.accent, 0.1);
	tokens["background-fill-ghost-active"] = alpha(colors.accent, 0.18);
	tokens["text-link"] = readable(colors.accent, fill, TEXT);
	for (const [name, color] of [
		["", colors.accent],
		["-negative", colors.red],
		["-warning", colors.yellow],
		["-positive", colors.green],
	] as const)
		tokens[`focus-ring${name}`] = readable(color, canvas, SHAPE);
	tokens["focus-halo"] = alpha(colors.accent, 0.4);
	tokens["focus-halo-negative"] = alpha(colors.red, 0.4);
	const senders = [colors.accent, colors.red, colors.green, colors.type, colors.blue, colors.yellow];
	for (const [at, color] of senders.entries()) tokens[`text-message-sender-${at + 1}`] = readable(color, fill, TEXT);
	return tokens;
}

/** The themes a person picked: an id per appearance, "" for Pi's own colors. */
export type Picks = Readonly<Record<Appearance, string>>;

/** Stronger than the page's own token rules, and than a style plugin's that repeat `:root` to win over those. */
const ROOT = ":root:root:root:root";

/** The style sheet of `picks`: each theme where the page shows its appearance, chosen or the device's; "" for none. */
export function sheetOf(picks: Picks): string {
	const parts: string[] = [];
	for (const appearance of ["light", "dark"] as const) {
		const theme = themeFor(appearance, picks[appearance]);
		if (theme === undefined) continue;
		const body = Object.entries(tokensOf(theme))
			.map(([name, color]) => `--semantic-color-${name}:${color}`)
			.join(";");
		parts.push(
			`${ROOT}[data-color-scheme="${appearance}"]{${body}}`,
			`@media (prefers-color-scheme:${appearance}){${ROOT}:not([data-color-scheme]){${body}}}`,
		);
	}
	return parts.join("\n");
}
