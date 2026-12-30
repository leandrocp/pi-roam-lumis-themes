// The plugin's texts people read. The themes' names are their own in every language.

import { lumisThemesPlugin } from "./plugin.ts";

export const messages = lumisThemesPlugin.messages({
	en: {
		title: "Color themes",
		command: "Color theme…",
		hint: "One theme for light and one for dark. Picking a theme also switches the page to its appearance.",
		search: "Search themes",
		none: "No theme matches",
		light: "Light",
		dark: "Dark",
		piDefault: "Pi default",
	},
	de: {
		title: "Farbthemen",
		command: "Farbthema…",
		hint: "Ein Thema für Hell und eines für Dunkel. Ein gewähltes Thema stellt die Seite auch auf sein Aussehen um.",
		search: "Themen suchen",
		none: "Kein Thema passt",
		light: "Hell",
		dark: "Dunkel",
		piDefault: "Pi-Standard",
	},
});
