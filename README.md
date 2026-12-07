# DSH Hello

English | [中文](https://github.com/ada87/dsh-hello/blob/main/README.zh.md) | [日本語](https://github.com/ada87/dsh-hello/blob/main/README.ja.md) | [Español](https://github.com/ada87/dsh-hello/blob/main/README.es.md) | [Français](https://github.com/ada87/dsh-hello/blob/main/README.fr.md) | [Deutsch](https://github.com/ada87/dsh-hello/blob/main/README.de.md) | [Русский](https://github.com/ada87/dsh-hello/blob/main/README.ru.md) | [Português](https://github.com/ada87/dsh-hello/blob/main/README.pt.md)

[![npm version](https://img.shields.io/npm/v/dsh-hello?color=3d7bfd)](https://www.npmjs.com/package/dsh-hello)
[![license](https://img.shields.io/npm/l/dsh-hello?color=3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/LICENSE)
[![dsh](https://img.shields.io/badge/dsh-0.2.x-3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md)

1. **Your sessions, everywhere.** Every workspace, live run state, pending counts, pins and unread sessions, with search over the whole list.
2. **Reply without opening a laptop.** Follow the output, queue a message behind the current turn, or steer the agent mid-turn.
3. **Approve tool calls and answer questions.** Allow once, allow the tool for the session, or deny, with command, diff and URL previews.
4. **A real terminal and the workspace.** Open a PTY in the session directory, preview code, Markdown, PDF and Office files, and browse session media.
5. **Push when you leave.** Optional FCM/APNs, or webhooks to WeCom, ntfy, Bark and ServerChan without Google services.
6. **Direct connection.** The app talks to your own Host through this plugin: no account, no relay, one token per device.

![DSH Hello on a tablet and a phone](https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/tablet-phone.png)

## Install

Open **Plugins → Add plugin**, enter `dsh-hello`, then install. Restart `dsh web` if the terminal asks.

| 1. Plugins | 2. Add plugin |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-plugins.png" width="420" alt="Open Plugins"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-add.png" width="420" alt="Add dsh-hello"> |

Then open **Settings → DSH Hello**. The page prints a four-digit pairing code and a QR code.

| 3. Settings | 4. Pair your phone |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-settings.png" width="300" alt="Settings menu"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-pair.png" width="300" alt="Pairing code and QR code"> |

From the CLI:

```sh
dsh plugin --profile web add dsh-hello
# restart dsh web if the result asks for it
```

## Pair your phone

Open the app, then **Connection → Add server → Plugin pairing**, and scan the QR code or type the code.

- The code is **one-time** by default and expires after five minutes; Settings offers **Permanent** and **Locked** modes.
- Each device gets its own token and can be renamed or revoked under **Settings → DSH Hello**.
- Four digits are convenient but low entropy. Keep dsh on a trusted LAN or Tailscale, or raise the code length before exposing it to the internet.
- Approvals and questions are off by default. To answer them from the phone, open **Settings → DSH Hello** and switch the interaction policy to **DSH first** or **Device first**.

## Usage

- **Sessions**: the drawer groups sessions by workspace and shows run state, pending approvals and unread weight.
- **Chat**: read the transcript, queue or steer, switch model, and fork a completed turn.
- **Approvals and questions**: answer from the phone with command, diff, URL or file-path previews.
- **Terminal, files and media**: a real shell in the session folder, syntax-highlighted code, document previews, and images grouped by month.
- **Automations**: inspect scheduled tasks, run one now, pause it, or read the delivery history.
- **Settings → DSH Hello**: pairing code, lock, approval policy, and the paired-device table.

| Sessions | Chat | Terminal |
|:--:|:--:|:--:|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/sessions.png" width="220" alt="Session drawer"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/chat.png" width="220" alt="Chat with tool calls"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/terminal.png" width="220" alt="Terminal"> |
| **Files** | **Media** | **Automations** |
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/files.png" width="220" alt="Workspace files"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/media.png" width="220" alt="Session media"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/automation.png" width="220" alt="Scheduled task"> |

## Requirements

- dsh **0.2.2 – 0.2.x** on the Host, with the `web` profile.
- The **DSH Hello** app for Android and iOS: <https://dsh.xdnote.com/>. It is a third-party client, not affiliated with DeepSeek.
- HTTPS or Tailscale for access outside a trusted network. Plain HTTP is a deliberate choice and the app warns before pairing over it.

## Documentation

- [Reference](https://github.com/ada87/dsh-hello/blob/main/docs/REFERENCE.md): configuration, HTTP API, push, security model and development.
- [Compatibility](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md): tested dsh versions and the support window.
- [Extending](https://github.com/ada87/dsh-hello/blob/main/docs/EXTENDING.md): configure, extend with a companion plugin, or fork.

MIT
