// The person's themes on the page: what is picked, which appearance shows, and picking one.

import type { Context } from "@earendil-works/pi-roam/v1";
import { Theme } from "@earendil-works/pi-roam/v1/web/chrome";
import { usePreference } from "@earendil-works/pi-roam/v1/web/preferences";
import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { Appearance, Picks } from "./palette.ts";
import { DarkTheme, LightTheme } from "./preferences.ts";

const DEVICE_DARK = "(prefers-color-scheme: dark)";

function watchDevice(changed: () => void): () => void {
	const device = matchMedia(DEVICE_DARK);
	device.addEventListener("change", changed);
	return () => device.removeEventListener("change", changed);
}

/** The appearance the page shows: the person's choice (Pi's Theme), or the device's under System. */
export function useShownAppearance(): Appearance {
	const [chosen] = usePreference(Theme);
	const deviceDark = useSyncExternalStore(watchDevice, () => matchMedia(DEVICE_DARK).matches);
	return chosen === "system" ? (deviceDark ? "dark" : "light") : chosen;
}

/** The appearance the page is drawn in right now, known before the preferences answer (the frame remembers it). */
export function drawnAppearance(): Appearance {
	const chosen = document.documentElement.dataset.colorScheme;
	if (chosen === "light" || chosen === "dark") return chosen;
	return matchMedia(DEVICE_DARK).matches ? "dark" : "light";
}

export type Themes = {
	readonly picks: Picks;
	readonly shown: Appearance;
	/** Picks theme `id` ("": Pi's own colors) for `appearance`, and shows that appearance when the page shows the other. */
	readonly pick: (appearance: Appearance, id: string, ctx: Context) => Promise<void>;
};

export function useThemes(): Themes {
	const [light, setLight] = usePreference(LightTheme);
	const [dark, setDark] = usePreference(DarkTheme);
	const [, setAppearance] = usePreference(Theme);
	const shown = useShownAppearance();
	const pick = useCallback(
		async (appearance: Appearance, id: string, ctx: Context) => {
			await (appearance === "light" ? setLight : setDark)(id, ctx);
			// System stays System while the device already shows the theme's appearance.
			if (appearance !== shown) await setAppearance(appearance, ctx);
		},
		[setLight, setDark, setAppearance, shown],
	);
	return useMemo(() => ({ picks: { light, dark }, shown, pick }), [light, dark, shown, pick]);
}
