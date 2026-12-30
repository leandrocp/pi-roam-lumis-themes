// The page's part: the themes shown on every page, their gallery under "Your preferences", and the command.

import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { type Command, command, pageHold, useCommand } from "@earendil-works/pi-roam/v1/web";
import { preferenceSection } from "@earendil-works/pi-roam/v1/web/preferences";
import { ThemeGallery, ThemeMenuPage } from "./gallery.tsx";
import { LumisIcon } from "./lumis-icon.tsx";
import { messages } from "./messages.ts";
import { lumisThemesPlugin } from "./plugin.ts";
import { ThemeHold } from "./theme-hold.tsx";

/** Color theme…: a menu page of every theme. */
const PickTheme: Command = {
	id: lumisThemesPlugin.id("pick"),
	title: messages.message("command"),
	icon: LumisIcon,
};

export default defineFacet((_host, self) => {
	pageHold(self, ThemeHold);
	command(self, PickTheme);
	pageHold(self, PickThemeHold);
	preferenceSection(self, {
		name: "color-themes",
		title: messages.message("title"),
		icon: LumisIcon,
		component: ThemeGallery,
	});
	self.contribute(Translations, messages.translations);
});

/** Handles the command from every app. */
function PickThemeHold() {
	useCommand(PickTheme, () => ({ page: <ThemeMenuPage /> }));
	return null;
}
