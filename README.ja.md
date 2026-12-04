# DSH Hello

[English](https://github.com/ada87/dsh-hello/blob/main/README.md) | [中文](https://github.com/ada87/dsh-hello/blob/main/README.zh.md) | 日本語 | [Español](https://github.com/ada87/dsh-hello/blob/main/README.es.md) | [Français](https://github.com/ada87/dsh-hello/blob/main/README.fr.md) | [Deutsch](https://github.com/ada87/dsh-hello/blob/main/README.de.md) | [Русский](https://github.com/ada87/dsh-hello/blob/main/README.ru.md) | [Português](https://github.com/ada87/dsh-hello/blob/main/README.pt.md)

[![npm version](https://img.shields.io/npm/v/dsh-hello?color=3d7bfd)](https://www.npmjs.com/package/dsh-hello)
[![license](https://img.shields.io/npm/l/dsh-hello?color=3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/LICENSE)
[![dsh](https://img.shields.io/badge/dsh-0.2.x-3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md)

1. **セッションをどこへでも。** ワークスペースごとに全セッションを表示し、実行状態、保留件数、ピン留め、未読をリアルタイムに反映。一覧全体を検索できます。
2. **PC に戻らず返信。** 出力を追いながら、現在のターンの後ろにメッセージを並べるか、実行中にそのまま割り込みます。
3. **スマホで承認と回答。** 1 回だけ許可、このセッションでツールを許可、拒否から選択。コマンド、diff、URL のプレビュー付きです。
4. **本物のターミナルとワークスペース。** セッションディレクトリで PTY を開き、コード、Markdown、PDF、Office ファイルをプレビューし、セッションのメディアを閲覧できます。
5. **離れても通知。** FCM/APNs は任意。Google サービスなしで WeCom、ntfy、Bark、ServerChan の Webhook も使えます。
6. **直接接続。** アプリはこのプラグイン経由で自分の Host に接続します。アカウントも中継も不要で、デバイスごとに 1 トークンです。

![タブレットとスマートフォンの DSH Hello](https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/tablet-phone.png)

## インストール

**プラグイン → プラグインを追加** を開き、`dsh-hello` を入力してインストールします。ターミナルに指示が出たら `dsh web` を再起動してください。

| 1. プラグイン | 2. プラグインを追加 |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-plugins.png" width="420" alt="プラグインを開く"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-add.png" width="420" alt="dsh-hello を追加"> |

次に **設定 → DSH Hello** を開きます。4 桁のペアリングコードと QR コードが表示されます。

| 3. 設定 | 4. スマホをペアリング |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-settings.png" width="300" alt="設定メニュー"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-pair.png" width="300" alt="ペアリングコードと QR コード"> |

コマンドラインからもインストールできます。

```sh
dsh plugin --profile web add dsh-hello
# 必要なら dsh web を再起動
```

## スマホをペアリング

アプリで **接続 → サーバーを追加 → プラグイン ペアリング** を開き、QR コードを読み取るかコードを入力します。

- コードは既定で**ワンタイム**で、5 分後に失効します。設定で**常時**または**ロック**に変更できます。
- デバイスごとに固有のトークンが発行され、**設定 → DSH Hello** で名前の変更や失効ができます。
- 4 桁は便利ですが推測されやすい値です。dsh は信頼できる LAN か Tailscale 内に置き、インターネットへ公開する前にコード長を増やしてください。

## 使い方

- **セッション**：ドロワーがワークスペースごとにまとめ、実行状態、承認待ち、未読の重みを表示します。
- **チャット**：履歴を読み、キューまたは割り込みで送信し、モデルを切り替え、完了したターンを分岐できます。
- **承認と質問**：コマンド、diff、URL、ファイルパスのプレビュー付きでスマホから回答します。
- **ターミナル、ファイル、メディア**：セッションフォルダーで本物のシェルを開き、コードをハイライト表示し、ドキュメントをプレビューできます。
- **自動化**：スケジュールされたタスクを確認し、今すぐ実行、一時停止、配信履歴の閲覧ができます。
- **設定 → DSH Hello**：ペアリングコード、ロック、承認ポリシー、ペアリング済みデバイスの一覧。

| セッション | チャット | ターミナル |
|:--:|:--:|:--:|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/sessions.png" width="220" alt="セッション一覧"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/chat.png" width="220" alt="チャットとツール呼び出し"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/terminal.png" width="220" alt="ターミナル"> |
| **ファイル** | **メディア** | **自動化** |
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/files.png" width="220" alt="ワークスペースのファイル"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/media.png" width="220" alt="セッションのメディア"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/automation.png" width="220" alt="スケジュールされたタスク"> |

## 動作環境

- Host で dsh **0.2.2 – 0.2.x** が動作し、`web` プロファイルが有効であること。
- Android と iOS の **DSH Hello** アプリ：<https://dsh.xdnote.com/>。DeepSeek とは無関係のサードパーティ製クライアントです。
- 信頼できるネットワークの外からは HTTPS または Tailscale を使用してください。平文 HTTP は意図的な選択で、アプリはペアリング前に警告します。

## ドキュメント

- [リファレンス](https://github.com/ada87/dsh-hello/blob/main/docs/REFERENCE.md)：設定、HTTP API、プッシュ、セキュリティモデル、開発。
- [互換性](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md)：テスト済みの dsh バージョンとサポート範囲。
- [拡張](https://github.com/ada87/dsh-hello/blob/main/docs/EXTENDING.md)：設定で拡張するか、プラグインを併用するか、fork するか。

MIT
