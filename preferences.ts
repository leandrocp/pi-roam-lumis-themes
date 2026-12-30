// The person's themes: one for light, one for dark, so System keeps following the device.

import { str } from "@earendil-works/pi-roam/v1";
import { lumisThemesPlugin } from "./plugin.ts";

/** The theme shown while the page is light: its id, "" for Pi's own colors. */
export const LightTheme = lumisThemesPlugin.preference<string>("light", { version: 1, schema: str(), default: "" });

/** The theme shown while the page is dark: its id, "" for Pi's own colors. */
export const DarkTheme = lumisThemesPlugin.preference<string>("dark", { version: 1, schema: str(), default: "" });
