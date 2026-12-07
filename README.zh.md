# DSH Hello

[English](https://github.com/ada87/dsh-hello/blob/main/README.md) | 中文 | [日本語](https://github.com/ada87/dsh-hello/blob/main/README.ja.md) | [Español](https://github.com/ada87/dsh-hello/blob/main/README.es.md) | [Français](https://github.com/ada87/dsh-hello/blob/main/README.fr.md) | [Deutsch](https://github.com/ada87/dsh-hello/blob/main/README.de.md) | [Русский](https://github.com/ada87/dsh-hello/blob/main/README.ru.md) | [Português](https://github.com/ada87/dsh-hello/blob/main/README.pt.md)

[![npm version](https://img.shields.io/npm/v/dsh-hello?color=3d7bfd)](https://www.npmjs.com/package/dsh-hello)
[![license](https://img.shields.io/npm/l/dsh-hello?color=3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/LICENSE)
[![dsh](https://img.shields.io/badge/dsh-0.2.x-3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md)

1. **会话随身带。** 按工作区浏览全部会话，实时显示运行状态、待处理数量、置顶与未读，并支持搜索。
2. **不必回到电脑。** 跟随实时输出，把消息排到当前轮之后，或在一轮进行中直接插话。
3. **在手机上审批与回答。** 允许一次、本会话放行该工具，或拒绝；审批卡可展开命令、diff 与 URL 预览。
4. **真实终端与工作区。** 在会话目录打开 PTY，预览代码、Markdown、PDF 与 Office 文件，浏览会话媒体。
5. **离开后也能收到通知。** 可选 FCM/APNs；也可以用企业微信、ntfy、Bark、Server酱 Webhook，无需 Google 服务。
6. **直连。** App 通过插件连接你自己的 Host：无账号、无中转，每台设备一个令牌。

![平板与手机上的 DSH Hello](https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/tablet-phone.png)

## 安装

打开 **插件 → 添加插件**，输入 `dsh-hello` 并安装。若终端提示，重启 `dsh web`。

| 1. 插件 | 2. 添加插件 |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-plugins.png" width="420" alt="打开插件"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-add.png" width="420" alt="添加 dsh-hello"> |

然后打开 **设置 → DSH Hello**，页面会显示四位配对码和二维码。

| 3. 设置 | 4. 配对手机 |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-settings.png" width="300" alt="设置菜单"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-pair.png" width="300" alt="配对码与二维码"> |

也可以用命令行：

```sh
dsh plugin --profile web add dsh-hello
# 如提示需要，重启 dsh web
```

## 配对手机

打开 App，进入 **连接 → 添加服务器 → 插件配对**，扫描二维码或输入配对码。

- 配对码默认**一次性**，五分钟后失效；设置页可切换到**长期**或**锁定**。
- 每台设备有独立令牌，可在 **设置 → DSH Hello** 中重命名或吊销。
- 四位码方便但熵低。请让 dsh 留在可信局域网或 Tailscale 内；若要暴露到公网，先调大码长并收紧尝试次数。
- 手机默认不接管审批和提问。要在手机上审批或回答，打开 **设置 → DSH Hello**，把交互策略切到 **DSH 优先** 或 **设备优先**。

## 使用

- **会话**：抽屉按工作区分组，显示运行状态、待审批数量与未读权重。
- **对话**：阅读记录、排队或插话、切换模型，已完成的一轮可以分叉。
- **审批与提问**：在手机上处理，支持命令、diff、URL 与文件路径预览。
- **终端、文件与媒体**：在会话目录运行真实 Shell，代码高亮，文档可预览，图片按月份归档。
- **自动化**：查看定时任务，立即执行、暂停，或查看投递历史。
- **设置 → DSH Hello**：配对码、锁定、审批策略与已配对设备列表。

| 会话 | 对话 | 终端 |
|:--:|:--:|:--:|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/sessions.png" width="220" alt="会话抽屉"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/chat.png" width="220" alt="对话与工具调用"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/terminal.png" width="220" alt="终端"> |
| **文件** | **媒体** | **自动化** |
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/files.png" width="220" alt="工作区文件"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/media.png" width="220" alt="会话媒体"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/automation.png" width="220" alt="定时任务"> |

## 环境要求

- Host 上运行 dsh **0.2.2 – 0.2.x**，并启用 `web` profile。
- Android 与 iOS 上的 **DSH Hello** App：<https://dsh.xdnote.com/>。它是第三方客户端，与 DeepSeek 官方无关。
- 从可信网络之外访问时使用 HTTPS 或 Tailscale。明文 HTTP 是明确的取舍，App 在配对前会警告。

## 文档

- [参考](https://github.com/ada87/dsh-hello/blob/main/docs/REFERENCE.md)：配置、HTTP API、推送、安全模型与开发。
- [兼容性](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md)：已测试的 dsh 版本与支持窗口。
- [扩展](https://github.com/ada87/dsh-hello/blob/main/docs/EXTENDING.md)：改配置、用配套插件扩展，或 fork。

MIT
