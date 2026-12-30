# Pi Roam Lumis Themes

A theme switcher for Pi Roam with the 231 color themes provided by [Lumis](https://lumis.sh).

It styles the whole interface, including buttons, dialogs and the sidebar, as well as your chat history, with syntax
highlighting for code blocks to match.

![Demo of the theme gallery](screenshots/demo.png)

![A chat with a code block in the Dracula theme](screenshots/chat.png)

## Features

- 231 themes from Neovim. [See the full list](https://docs.lumis.sh/reference/themes)
- Styles the interface: buttons, dialogs, menus, sidebar and tabs
- Styles your chats: messages, code blocks, diffs, tables and links
- Separate themes for light and dark, so Pi Roam can still follow your device
- Searchable gallery, plus a command menu for keyboard users
- Your picks follow you to every browser you sign in on

## Install

```sh
pi-roam plugin install git:github.com/leandrocp/pi-roam-lumis-themes
```

Or open **Plugins → Add plugin** in Pi Roam and paste `git:github.com/leandrocp/pi-roam-lumis-themes`.

## Quick start

1. Press `Ctrl+K` (`Cmd+K` on a Mac) and choose **Color theme…**.
2. Type a name, like `tokyo`.
3. Press `Enter` to apply it.

Prefer to browse? Open your settings and go to **Color themes** to see every theme in its own colors.

Pick a dark theme while you're in light mode and Pi Roam switches to dark for you, and the other way round. To get the
original colors back, choose **Pi default**.

## Develop

```sh
npm install --ignore-scripts
npm run format
npm run check
npm test
npm run test:page     # needs Chrome or Chromium
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for how themes are turned into page colors, how to update them, and a known issue
with `npm run test:page`.

## Licenses

The plugin is released under the [MIT license](LICENSE).

The theme colors come from their original Neovim plugins, each under its own license. See
[licenses/NOTICE.md](licenses/NOTICE.md) for the full list.
