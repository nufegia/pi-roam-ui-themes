# Contributing to UI Themes for Pi Roam

The plugin uses Pi Roam’s v1 API, fonts and personal preferences. For a visual change, include a small before-and-after comparison using sample content. For a translation, name the menu or panel where the text appears.

## Check a clean checkout

Use Node.js 26.15.1 and npm. The lockfile pins Pi Roam 1.11.0 for development. A running Pi provides its own copy of the API.

```sh
npm ci --ignore-scripts
npm run check
npm run test:install
```

- `npm run check` runs TypeScript, Biome, Pi’s plugin checker and the automated tests. The tests cover ID and version consistency, preference compatibility, title translations, option labels, palette contrast, native fonts and documentation links.
- `npm run test:install` uses a temporary Pi with its own directory and port. It exercises installation, switching, removal and reinstallation. It stops the test Pi before deleting the temporary files.
- The workflow runs the first two commands on Linux, macOS and Windows. The installation test runs on Linux and macOS.

For an interactive preview, copy the tracked files into a separate directory outside the checkout. The development installation contains Pi’s own plugins under `node_modules`. Pi can refuse a source containing the running host’s plugin directory.

## What lives where

| File | Role |
| --- | --- |
| [plugin.json](plugin.json) · [plugin.ts](plugin.ts) | Public metadata and the stable ID `refined.appearance` |
| [preferences.ts](preferences.ts) · [server.ts](server.ts) | Per-person palette, spacing and width |
| [bindings.ts](bindings.ts) · [web.tsx](web.tsx) | Typed Pi contracts, menu registration and cleanup |
| [messages.ts](messages.ts) · [settings.tsx](settings.tsx) | Localized labels and native radio controls |
| [theme-icon.tsx](theme-icon.tsx) · [preview.tsx](preview.tsx) | Menu icon and live previews |
| [palette.module.css](palette.module.css) · [typography.module.css](typography.module.css) | Color roles, text scale and touch adjustments |
| [conversation.module.css](conversation.module.css) · [workspace.module.css](workspace.module.css) · [settings.module.css](settings.module.css) | Transcript, sidebar, menus and settings panel |

## Review a change

1. Check all three palettes in light and dark mode. Try a narrow pane, a long code block and text at increased zoom.
2. Use Tab and arrow keys. Confirm that focus is visible and that selection has a check mark. Keep hover backgrounds flush with row dividers.
3. Keep a draft open. Choose **Original**, then reselect a theme. The draft and Pi’s built-in color mode should survive.
4. Check a second language. Only the title is localized in the plugin manager. Keep the manifest description in English.
5. Remove names, paths, sign-in links and conversation history from screenshots and logs. Include the Pi version, operating system and reproduction steps in bug reports.

Keep the illustrated [English](.github/README.md) and [Simplified Chinese](README.zh-CN.md) guides in sync. Pi displays the root [README](README.md) in the plugin manager. Use simple text and lists there so it stays readable without images or HTML. The project uses the [MIT license](LICENSE).
