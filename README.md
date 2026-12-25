# UI Themes for Pi Roam

Choose Jade, Clay or Graphite in light or dark mode. Give the conversation more room or fit more messages on screen while keeping Pi’s fonts, zoom and keyboard controls.

[简体中文图文指南](https://github.com/nufegia/pi-roam-ui-themes/blob/main/README.zh-CN.md) · [Illustrated guide](https://github.com/nufegia/pi-roam-ui-themes#readme)

## Get started

On Home, select Coding to get to work. The tour stays available as a small shortcut. Models and Radius sit side by side on wide screens.

Open your account and choose UI themes. You can also search for Customize UI themes in the command menu. The palette previews follow your spacing and chat width choices.

- Jade pairs a cool sidebar with a green accent.
- Clay uses a warm paper background and terracotta accents.
- Graphite keeps the interface neutral.
- Original restores Pi’s layout and remembers your other choices.

The owner starts with Jade. Other people on the same Pi start with Original. Each person’s preferences follow them across open Pi windows. Color mode is Pi’s own setting and stays in effect after removal.

## Install

As a Pi owner, choose Plugins → Add plugin. Paste this source to follow stable releases.

    https://github.com/nufegia/pi-roam-ui-themes.git@stable

Choose Look up, review the source and access notice, then choose Install. Open Source to confirm that Updates says “follows its source”.

## Update or remove

- Choose Plugins → Check now or enable Check automatically. When an update is available, use the update button under Source. Check again reloads local files.
- Already pinned to a version? Remove the source once, then add the stable URL above. Pi keeps your preferences. Keep only one source for refined.appearance, including older Roam Refined installations.
- To stay on one release, use its tag instead of @stable. For a local installation, add the folder containing plugin.json, keep it in place and replace its files manually before restarting Pi.
- Turn off the plugin in Plugins to disable it for everyone. To uninstall it, choose Source → Remove and confirm.

## Access and compatibility

Pi grants server plugins access to its data. The server entry point registers three personal preferences. This plugin adds no telemetry, remote fonts or external services. Styles rely on the host’s component attributes and design tokens.

Tested with Pi Roam 1.10.0 and 1.11.0. Independent community plugin under the MIT license.

[Contributing](https://github.com/nufegia/pi-roam-ui-themes/blob/main/CONTRIBUTING.md) · [License](https://github.com/nufegia/pi-roam-ui-themes/blob/main/LICENSE)
