// The server's part: the two preferences, and the head script that shows the theme from the first frame.

import { defineFacet } from "@earendil-works/pi-roam/v1";
import { PageHeadScripts } from "@earendil-works/pi-roam/v1/server";
import { Preferences } from "@earendil-works/pi-roam/v1/server/preferences";
import { DarkTheme, LightTheme } from "./preferences.ts";
import { SHEET_HEAD_SCRIPT } from "./sheet.ts";

export default defineFacet((_host, self) => {
	self.contribute(Preferences, [LightTheme, DarkTheme]);
	self.contribute(PageHeadScripts, { source: SHEET_HEAD_SCRIPT, when: "always" });
});
