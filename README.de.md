# DSH Hello

[English](https://github.com/ada87/dsh-hello/blob/main/README.md) | [中文](https://github.com/ada87/dsh-hello/blob/main/README.zh.md) | [日本語](https://github.com/ada87/dsh-hello/blob/main/README.ja.md) | [Español](https://github.com/ada87/dsh-hello/blob/main/README.es.md) | [Français](https://github.com/ada87/dsh-hello/blob/main/README.fr.md) | Deutsch | [Русский](https://github.com/ada87/dsh-hello/blob/main/README.ru.md) | [Português](https://github.com/ada87/dsh-hello/blob/main/README.pt.md)

[![npm version](https://img.shields.io/npm/v/dsh-hello?color=3d7bfd)](https://www.npmjs.com/package/dsh-hello)
[![license](https://img.shields.io/npm/l/dsh-hello?color=3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/LICENSE)
[![dsh](https://img.shields.io/badge/dsh-0.2.x-3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md)

1. **Deine Sitzungen, überall.** Alle Workspaces, Live-Status, offene Vorgänge, angeheftete und ungelesene Sitzungen, mit Suche über die ganze Liste.
2. **Antworten, ohne den Laptop zu öffnen.** Folge der Ausgabe, reihe eine Nachricht hinter dem laufenden Turn ein oder greife mitten im Turn ein.
3. **Tool-Aufrufe freigeben und Fragen beantworten.** Einmal erlauben, das Tool für die Sitzung erlauben oder ablehnen, mit Vorschau von Befehl, Diff und URL.
4. **Ein echtes Terminal und der Workspace.** Öffne ein PTY im Sitzungsordner, sieh dir Code, Markdown, PDF und Office-Dateien an und durchstöbere Sitzungsmedien.
5. **Benachrichtigungen, wenn du gehst.** Optional FCM/APNs oder Webhooks zu WeCom, ntfy, Bark und ServerChan ohne Google-Dienste.
6. **Direkte Verbindung.** Die App spricht über dieses Plugin mit deinem eigenen Host: kein Konto, kein Relay, ein Token pro Gerät.

![DSH Hello auf Tablet und Smartphone](https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/tablet-phone.png)

## Installation

Öffne **Plugins → Plugin hinzufügen**, gib `dsh-hello` ein und installiere es. Starte `dsh web` neu, wenn das Terminal es verlangt.

| 1. Plugins | 2. Plugin hinzufügen |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-plugins.png" width="420" alt="Plugins öffnen"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-add.png" width="420" alt="dsh-hello hinzufügen"> |

Öffne dann **Einstellungen → DSH Hello**. Die Seite zeigt einen vierstelligen Kopplungscode und einen QR-Code.

| 3. Einstellungen | 4. Telefon koppeln |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-settings.png" width="300" alt="Einstellungsmenü"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-pair.png" width="300" alt="Kopplungscode und QR-Code"> |

Per Kommandozeile:

```sh
dsh plugin --profile web add dsh-hello
# starte dsh web neu, wenn das Ergebnis es verlangt
```

## Telefon koppeln

Öffne die App und gehe zu **Verbindung → Server hinzufügen → Plugin-Kopplung**; scanne den QR-Code oder gib den Code ein.

- Der Code ist standardmäßig **einmalig** und läuft nach fünf Minuten ab; in den Einstellungen gibt es **Dauerhaft** und **Gesperrt**.
- Jedes Gerät erhält ein eigenes Token und lässt sich unter **Einstellungen → DSH Hello** umbenennen oder widerrufen.
- Vier Ziffern sind bequem, aber wenig entropisch. Halte dsh in einem vertrauenswürdigen LAN oder Tailscale, oder erhöhe die Codelänge, bevor du es ins Internet stellst.

## Verwendung

- **Sitzungen**: Die Schublade gruppiert Sitzungen nach Workspace und zeigt Status, offene Freigaben und ungelesenes Gewicht.
- **Chat**: Verlauf lesen, einreihen oder eingreifen, Modell wechseln und einen abgeschlossenen Turn abzweigen.
- **Freigaben und Fragen**: vom Telefon beantworten, mit Vorschau von Befehl, Diff, URL oder Dateipfad.
- **Terminal, Dateien und Medien**: eine echte Shell im Sitzungsordner, hervorgehobener Code, Dokumentvorschauen und nach Monat gruppierte Bilder.
- **Automatisierung**: geplante Aufgaben ansehen, sofort ausführen, pausieren oder den Zustellverlauf lesen.
- **Einstellungen → DSH Hello**: Kopplungscode, Sperre, Freigaberichtlinie und Geräteliste.

| Sitzungen | Chat | Terminal |
|:--:|:--:|:--:|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/sessions.png" width="220" alt="Sitzungsliste"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/chat.png" width="220" alt="Chat mit Tool-Aufrufen"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/terminal.png" width="220" alt="Terminal"> |
| **Dateien** | **Medien** | **Automatisierung** |
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/files.png" width="220" alt="Workspace-Dateien"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/media.png" width="220" alt="Sitzungsmedien"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/automation.png" width="220" alt="Geplante Aufgabe"> |

## Voraussetzungen

- dsh **0.2.2 – 0.2.x** auf dem Host, mit dem Profil `web`.
- Die **DSH Hello**-App für Android und iOS: <https://dsh.xdnote.com/>. Sie ist ein Drittanbieter-Client ohne Verbindung zu DeepSeek.
- HTTPS oder Tailscale außerhalb eines vertrauenswürdigen Netzes. Unverschlüsseltes HTTP ist eine bewusste Entscheidung; die App warnt vor dem Koppeln.

## Dokumentation

- [Referenz](https://github.com/ada87/dsh-hello/blob/main/docs/REFERENCE.md): Konfiguration, HTTP-API, Push, Sicherheitsmodell und Entwicklung.
- [Kompatibilität](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md): getestete dsh-Versionen und Supportfenster.
- [Erweitern](https://github.com/ada87/dsh-hello/blob/main/docs/EXTENDING.md): konfigurieren, mit einem Begleit-Plugin erweitern oder forken.

MIT
