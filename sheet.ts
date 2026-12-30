// The page's one theme sheet. The page's CSP refuses inline `<style>`, so it is a constructed sheet, adopted by the
// document. Its text is kept in `localStorage`: the head script adopts it before the first paint, so a reload shows no
// flash of Pi's own colors, and the page's hold takes the same sheet over once the preferences answer.

import { lumisThemesPlugin } from "./plugin.ts";

/** Where the sheet's text is kept, and the page's global that holds the sheet. */
const KEY = lumisThemesPlugin.id("sheet");

/** Adopts the sheet this browser had last, before the page's first paint. */
export const SHEET_HEAD_SCRIPT = `(() => {
	try {
		const text = localStorage.getItem(${JSON.stringify(KEY)});
		if (!text) return;
		const sheet = new CSSStyleSheet();
		sheet.replaceSync(text);
		document.adoptedStyleSheets.push(sheet);
		window[${JSON.stringify(KEY)}] = sheet;
	} catch {}
})();`;

type Shared = { [KEY]?: CSSStyleSheet };

/** Shows `text` as the page's theme sheet, and keeps it for the next page's start. */
export function showSheet(text: string): void {
	const shared = window as unknown as Shared;
	let sheet = shared[KEY];
	if (sheet === undefined) {
		sheet = new CSSStyleSheet();
		shared[KEY] = sheet;
	}
	sheet.replaceSync(text);
	if (!document.adoptedStyleSheets.includes(sheet)) document.adoptedStyleSheets.push(sheet);
	try {
		if (text === "") localStorage.removeItem(KEY);
		else localStorage.setItem(KEY, text);
	} catch {
		// Storage full or refused: the next page starts in Pi's own colors until the preferences answer.
	}
	announce();
}

/** Takes the sheet off the page (the plugin turned off). */
export function removeSheet(): void {
	const shared = window as unknown as Shared;
	const sheet = shared[KEY];
	if (sheet === undefined) return;
	document.adoptedStyleSheets = document.adoptedStyleSheets.filter((each) => each !== sheet);
	delete shared[KEY];
	announce();
}

/**
 * Tells what draws with the page's colors outside CSS (the terminals) to read them again: it watches the root's
 * `data-color-scheme`, so the attribute is written as it already was.
 */
function announce(): void {
	const { dataset } = document.documentElement;
	const scheme = dataset.colorScheme;
	dataset.colorScheme = scheme ?? "light";
	if (scheme === undefined) delete dataset.colorScheme;
}
