# Lumis themes

A theme switcher for Pi Roam with the 231 color themes [Lumis](https://lumis.sh) ships (Dracula, Catppuccin, Gruvbox,
Tokyo Night, Rosé Pine, …). A theme colors the whole page: canvas, text, buttons, statuses and code.

## Install

```sh
pi-roam plugin install git:github.com/leandrocp/pi-roam-lumis-themes
```

Or in Pi Roam: Plugins → Add plugin → `git:github.com/leandrocp/pi-roam-lumis-themes`.

| Dark (Dracula) | Light (Catppuccin Latte) |
| --- | --- |
| ![The gallery in Dracula](screenshots/gallery-dark.png) | ![The gallery in Catppuccin Latte](screenshots/gallery-light.png) |

## For people

- **Your settings → Color themes**: every theme as a card in its own colors, with a search.
- **Command menu → Color theme…**: the same themes as a list.

You keep one theme for light and one for dark, so Appearance's System still follows the device. Picking a theme for the
appearance the page isn't showing also switches Appearance to it. **Pi default** gives Pi's own colors back. The picks are
yours alone and follow you to every browser you sign in on.

![The command menu's theme list](screenshots/command-menu.png)

## How a theme becomes the page's colors

Lumis themes are for code: they give a background, a text color and syntax colors. `palette.ts` makes the rest from
those: surfaces and borders are steps between background and text, the accent is the theme's first colorful syntax color
that doesn't read as an error, and red, yellow, green and blue are its own nearest ones. Text is moved toward white or
black where it would read below 4.5:1, code colors below 3:1, so a few themes look slightly stronger here than in Neovim.

Five Solarized variants leave their background to the terminal; they get Solarized's own (`scripts/build-themes.mjs`).

## Develop

```sh
npm install --ignore-scripts
npm run themes        # writes themes.ts and licenses/ from @lumis-sh/themes (after changing its version)
npm run format
npm run check
npm test
npm run test:page     # needs Chrome or Chromium (CHROMIUM_BIN names one)
```

With Pi Roam 1.12 `npm run test:page` fails to build the plugin when `node_modules` lies inside this folder ("outside the
plugin's root"); run it from a copy whose `node_modules` is in the parent folder.

## Licenses

The plugin is MIT (`LICENSE`). The themes' colors come from their Neovim plugins, each under its own license: `licenses/NOTICE.md`.
