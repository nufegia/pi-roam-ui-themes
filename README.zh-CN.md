# Pi Roam 界面主题

给 Pi Roam 换一套配色，调节消息间距，让对话与输入框保持相同宽度。松墨、陶土和石墨都支持浅色与深色模式。

[English](.github/README.md) · [安装](#安装) · [配色](#配色) · [参与开发](CONTRIBUTING.md)

![Pi Roam 界面主题，松墨、陶土和石墨三张叠放的色卡](docs/assets/zh-CN/cover.jpg)

| Pi Roam 原版 | 松墨 · 舒适 |
| :---: | :---: |
| [![Pi Roam 原版对话界面](docs/assets/zh-CN/original-light.png)](docs/assets/zh-CN/original-light.png) | [![同一段对话切换至松墨配色](docs/assets/zh-CN/jade-light.png)](docs/assets/zh-CN/jade-light.png) |

## 安装

以 **Pi 所有者**身份登录，打开命令菜单，搜索「**插件**」，选择「**添加插件**」。已在 Pi Roam 1.10.0 和 1.11.0 上验证。

1. 在「**来源**」中粘贴下方地址，跟随稳定版更新。

   ```text
   https://github.com/nufegia/pi-roam-ui-themes.git@stable
   ```

2. 点击「**查找**」，核对来源、版本、插件名称和权限提示，再点「**安装**」。
3. 点击右上角的账户名，打开「**界面主题**」，选择配色。也可以在命令菜单里搜索「**调整界面主题**」。

**已经安装过？** 如果插件详情中的「更新方式」显示「已固定」，先移除旧来源，再用上面的地址安装一次。Pi 会保留你的主题偏好。切换成功后，「更新方式」会显示「跟随其来源」。`@stable` 只提供已发布的稳定版。

若要固定在某个版本，可使用 `https://github.com/nufegia/pi-roam-ui-themes.git@v0.4.1`。也可以[下载 ZIP](https://github.com/nufegia/pi-roam-ui-themes/releases/download/v0.4.1/pi-roam-ui-themes-0.4.1.zip)，解压到运行 Pi 的机器上，在「来源」中填入包含 `plugin.json` 的文件夹路径，例如 `~/Themes/pi-roam-ui-themes`。本地安装后请保留这个文件夹。

<details>
<summary>观看本地安装和切换配色演示 · 约 20 秒</summary>

![从添加插件、核对权限到在界面主题里选择陶土的操作演示](docs/assets/zh-CN/install.gif)

</details>

首次安装后，所有者默认使用「松墨」。同一台 Pi 上的其他成员默认使用「原版」，可以自行选择主题。个人设置会同步到已打开的其他 Pi 窗口。

## 配色

点击图片可以查看大图。

| 配色 | 浅色 | 深色 |
| :--- | :---: | :---: |
| **松墨**<br>清凉的墨绿色 | [![松墨浅色](docs/assets/zh-CN/jade-light.png)](docs/assets/zh-CN/jade-light.png) | [![松墨深色](docs/assets/zh-CN/jade-dark.png)](docs/assets/zh-CN/jade-dark.png) |
| **陶土**<br>温暖的纸色 | [![陶土浅色](docs/assets/zh-CN/clay-light.png)](docs/assets/zh-CN/clay-light.png) | [![陶土深色](docs/assets/zh-CN/clay-dark.png)](docs/assets/zh-CN/clay-dark.png) |
| **石墨**<br>中性灰调 | [![石墨浅色](docs/assets/zh-CN/graphite-light.png)](docs/assets/zh-CN/graphite-light.png) | [![石墨深色](docs/assets/zh-CN/graphite-dark.png)](docs/assets/zh-CN/graphite-dark.png) |

## 界面主题

![中文设置面板，包含配色预览、明暗模式、界面密度和对话宽度](docs/assets/zh-CN/settings.png)

- **明暗模式**沿用 Pi 自带的「跟随系统」「浅色」「深色」。移除插件后仍保留这个选择。
- **界面密度**调节列表、消息与控件的间距。**对话宽度**同时改变对话和输入框的最大宽度。
- **原版**恢复 Pi 的原始界面，并保留已选的密度和宽度，方便下次切换。

字体和缩放由 Pi 管理。标准缩放下，桌面正文和输入框为 13.5 像素。触屏正文为 15 像素，输入框至少为 16 像素。可以用 Tab 和方向键操作面板。

设置入口、面板、命令与插件名称跟随 Pi 的语言。支持简体中文、繁体中文、英语、德语、西班牙语、法语、日语和韩语。插件描述统一使用英文。

## 更新与移除

| 目的 | 操作 |
| --- | --- |
| 检查稳定版更新 | 在「插件」页点击「立即检查」，或开启「自动检查」。插件详情里的「重新检查」只会重新加载本地文件。 |
| 安装可用更新 | 打开「Pi Roam 界面主题」的详情，在「来源」下点击「更新到…」。即使开启自动检查，安装仍由你确认。 |
| 更新本地文件夹 | 在同一路径替换插件文件，然后重启对应的 Pi。依赖清单变化时，仅点击「应用」可能仍提示「需要安装」。 |
| 对所有人停用 | 在「插件」页关闭开关。停用期间，插件名称会恢复为英文 **UI Themes for Pi Roam**。 |
| 移除 | 打开插件详情，在「来源」下点「移除」并确认。Pi 保留已保存的偏好。使用本地文件夹时，移除后即可删除该文件夹。 |

从旧版 **Roam Refined** 升级时，插件标识仍为 `refined.appearance`。同一台 Pi 只注册一份。若要更换安装方式，请先移除旧来源。

## 权限与兼容性

Pi 允许服务端插件访问该 Pi 的数据。安装前请核对来源。[服务端入口](server.ts)只注册三项个人偏好。插件没有加入遥测、远程字体或外部服务。网页样式依赖 Pi 现有的组件属性和样式变量，升级 Pi 后可能需要适配。

独立社区插件。[MIT 许可](LICENSE) · [更新记录](CHANGELOG.md) · [开发与测试](CONTRIBUTING.md)
