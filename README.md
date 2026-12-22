# UI Themes for Pi Roam

Choose Jade, Clay or Graphite in light or dark mode. Give the conversation more room or fit more messages on screen while keeping Pi’s fonts, zoom and keyboard controls.

## Get started

Open your account and choose UI themes. You can also search for Customize UI themes in the command menu. The palette previews follow your spacing and chat width choices.

- Jade pairs a cool sidebar with a green accent.
- Clay uses a warm paper background and terracotta accents.
- Graphite keeps the interface neutral.
- Original restores Pi’s layout and remembers your other choices.

The owner starts with Jade. Other people on the same Pi start with Original. Each person’s preferences follow them across open Pi windows. Color mode is Pi’s own setting and stays in effect after removal.

## Install

As a Pi owner, open Plugins in the command menu and choose Add plugin. Paste the repository’s HTTPS clone URL or enter the full path to the folder containing `plugin.json` on the machine running Pi. Choose Look up and review the source, version and access notice before choosing Install. Keep a local folder in place.

## Update or remove

- For Git installations, choose Check now in Plugins. Open the plugin’s Source section to review an available update.
- For local installations, replace the files in the same folder and restart that Pi.
- To switch off themes for everyone, use the switch in Plugins. To remove the source, open this plugin’s Source section, choose Remove and confirm. Saved preferences remain available.
- If you used Roam Refined, keep just one source for `refined.appearance`. Remove the old source before changing installation methods.

## Access and compatibility

Pi grants server plugins access to its data. The server entry point registers three personal preferences. This plugin adds no telemetry, remote fonts or external services. Styles rely on the host’s component attributes and design tokens.

Tested with Pi Roam 1.10.0 and 1.11.0. Independent community plugin under the MIT license.

[Illustrated guide](.github/README.md) · [简体中文](README.zh-CN.md) · [Contributing](CONTRIBUTING.md) · [License](LICENSE)
