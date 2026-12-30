// Shows the person's themes on every page, for the page's life.

import { MyPreferences, readPreferenceValue } from "@earendil-works/pi-roam/v1/preferences";
import { useHeld } from "@earendil-works/pi-roam/v1/web";
import { useEffect, useLayoutEffect } from "react";
import { sheetOf, themeFor } from "./palette.ts";
import { DarkTheme, LightTheme } from "./preferences.ts";
import { removeSheet, showSheet } from "./sheet.ts";
import { useShownAppearance } from "./use-themes.ts";

const CURRENT = ["current"] as const;

/** A theme preference's value; `undefined` until it answers: the sheet the page started with stays until then. */
function useKnown(preference: typeof LightTheme): string | undefined {
	const hold = useHeld(MyPreferences, { key: preference.name }, CURRENT);
	return hold.kind === "ready" ? readPreferenceValue(preference, hold.held.data.current) : undefined;
}

export function ThemeHold() {
	const light = useKnown(LightTheme);
	const dark = useKnown(DarkTheme);
	const shown = useShownAppearance();
	useLayoutEffect(() => {
		if (light !== undefined && dark !== undefined) showSheet(sheetOf({ light, dark }));
	}, [light, dark]);
	useLayoutEffect(() => removeSheet, []);
	// After the frame's own (a layout effect), so this tag is the head's first: the one the browser takes.
	const bar = themeFor(shown, (shown === "light" ? light : dark) ?? "")?.colors.background;
	useEffect(() => {
		if (bar === undefined) return;
		const tag = document.createElement("meta");
		tag.name = "theme-color";
		tag.content = bar;
		document.head.prepend(tag);
		return () => tag.remove();
	}, [bar]);
	return null;
}
