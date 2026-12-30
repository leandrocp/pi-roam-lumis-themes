# Contributing

See [Develop](README.md#develop) in the README for the setup and everyday commands.

## How a theme becomes the page's colors

Lumis themes are for code: they give a background, a text color and syntax colors. `palette.ts` makes the rest from
those: surfaces and borders are steps between background and text, the accent is the theme's first colorful syntax color
that doesn't read as an error, and red, yellow, green and blue are its own nearest ones. Text is moved toward white or
black where it would read below 4.5:1, code colors below 3:1, so a few themes look slightly stronger here than in Neovim.

Five Solarized variants leave their background to the terminal; they get Solarized's own (`scripts/build-themes.mjs`).

## Updating the themes

`themes.ts` and `licenses/` are generated from the `@lumis-sh/themes` package, so don't edit them by hand. To move to a
newer version:

```sh
npm install --save-dev --save-exact --ignore-scripts @lumis-sh/themes@latest
npm run themes
npm test
```

If the number of themes changed, update it in the README.

## Running the page tests

`npm run test:page` needs Chrome or Chromium. Set `CHROMIUM_BIN` if it isn't found by itself.

With Pi Roam 1.12 the test can't build the plugin when `node_modules` is inside this folder, and fails with "outside the
plugin's root". Until that's fixed, run it from a copy of the repo whose `node_modules` is in the parent folder.
