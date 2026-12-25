# UI Themes for Pi Roam

Three palettes for Pi Roam, each with a light and dark mode. Adjust the spacing, match the composer to the width of your conversation and keep Pi’s familiar fonts.

[简体中文](../README.zh-CN.md) · [Install](#install) · [Palettes](#palettes) · [Contribute](../CONTRIBUTING.md)

![UI Themes for Pi Roam. Jade, clay and graphite swatches with an embossed conversation.](../docs/assets/cover.jpg)

| Pi Roam · Original | Jade · Relaxed |
| :---: | :---: |
| [![Original Pi Roam with a sample conversation](../docs/assets/en/original-light.png)](../docs/assets/en/original-light.png) | [![The same conversation with Jade](../docs/assets/en/jade-light.png)](../docs/assets/en/jade-light.png) |

## Install

Sign in as a **Pi owner**. Open the command menu, search for **Plugins**, then choose **Add plugin**. Tested with Pi Roam 1.10.0 and 1.11.0.

1. Paste the stable release URL into **Source**.

   ```text
   https://github.com/nufegia/pi-roam-ui-themes.git@stable
   ```

2. Choose **Look up**. Review the source, plugin name, version and access notice, then choose **Install**.
3. Open your account → **UI themes** to choose a palette. You can also search for **Customize UI themes** in the command menu.

**Already installed?** If **Updates** says **pinned**, remove the old source once, then add the URL above. Pi keeps your preferences. With `@stable`, **Updates** shows **follows its source**. Only published stable releases go to this branch.

To pin a specific version, use `https://github.com/nufegia/pi-roam-ui-themes.git@v0.4.1`. For a local installation, [download the ZIP](https://github.com/nufegia/pi-roam-ui-themes/releases/download/v0.4.1/pi-roam-ui-themes-0.4.1.zip) and extract it on the machine running Pi. Enter the path to the folder containing `plugin.json`, such as `~/Themes/pi-roam-ui-themes`. Keep the folder in place.

<details>
<summary>Watch the local installation and palette change · 20 seconds</summary>

![Install a local folder in Plugins, review access, open UI themes and select Clay](../docs/assets/en/install.gif)

</details>

The owner starts with **Jade**. Other people on the same Pi keep **Original** until they opt in. Each person’s choices follow them across open Pi windows.

## Palettes

Select an image to see it at full size.

| Palette | Light | Dark |
| :--- | :---: | :---: |
| **Jade**<br>Cool green | [![Jade in light mode](../docs/assets/en/jade-light.png)](../docs/assets/en/jade-light.png) | [![Jade in dark mode](../docs/assets/en/jade-dark.png)](../docs/assets/en/jade-dark.png) |
| **Clay**<br>Warm paper | [![Clay in light mode](../docs/assets/en/clay-light.png)](../docs/assets/en/clay-light.png) | [![Clay in dark mode](../docs/assets/en/clay-dark.png)](../docs/assets/en/clay-dark.png) |
| **Graphite**<br>Neutral grey | [![Graphite in light mode](../docs/assets/en/graphite-light.png)](../docs/assets/en/graphite-light.png) | [![Graphite in dark mode](../docs/assets/en/graphite-dark.png)](../docs/assets/en/graphite-dark.png) |

## Make it yours

![The UI themes panel with four previews, color mode, spacing and chat width](../docs/assets/en/settings.png)

- **Color mode** uses Pi’s System, Light and Dark setting. It stays in effect after removal.
- **Spacing** adjusts list rows, messages and controls. **Chat width** changes the maximum width of the conversation and composer together.
- **Original** restores Pi’s layout and keeps your spacing and width preferences for later.

Pi controls fonts and zoom. At standard zoom, desktop messages and the composer use 13.5px type. Touch layouts use 15px for messages and at least 16px for text entry. Tab and arrow keys work in the panel.

The account menu, panel, command and plugin title follow Pi’s language. Available in English, German, Spanish, French, Japanese, Korean, Simplified Chinese and Traditional Chinese. The plugin description stays in English.

## Update or remove

| Goal | Steps |
| --- | --- |
| Check for releases | Choose **Plugins → Check now** or turn on **Check automatically**. The **Check again** button in the plugin details reloads local files. |
| Install an update | Open **UI Themes for Pi Roam → Source → Update to …** when a new release is available. Automatic checks leave installation up to you. |
| Update a local copy | Replace the files in the same folder and restart that Pi. If the dependency list changed, Pi may still show “Needs install” after **Apply**. |
| Disable for everyone | Turn off the switch in **Plugins**. Pi shows the English title while the translation code is disabled. |
| Remove | Open the plugin in **Plugins** → **Source** → **Remove**. Confirm removal. Pi keeps the stored preferences. You can then delete a local copy. |

Upgrading from **Roam Refined**? The ID `refined.appearance` is unchanged. Register only one copy at a time. To switch installation methods, remove the old source first.

## Access and compatibility

Pi grants server plugins access to the Pi’s data. Review the source before installing. [The server entry point](../server.ts) registers three personal preferences. The plugin adds no telemetry, remote fonts or external services. The web styles use Pi’s existing component attributes and design tokens, which can change between versions.

Independent community plugin. [MIT license](../LICENSE) · [Changes](../CHANGELOG.md) · [Development and tests](../CONTRIBUTING.md)
