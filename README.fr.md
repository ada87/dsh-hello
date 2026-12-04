# DSH Hello

[English](https://github.com/ada87/dsh-hello/blob/main/README.md) | [中文](https://github.com/ada87/dsh-hello/blob/main/README.zh.md) | [日本語](https://github.com/ada87/dsh-hello/blob/main/README.ja.md) | [Español](https://github.com/ada87/dsh-hello/blob/main/README.es.md) | Français | [Deutsch](https://github.com/ada87/dsh-hello/blob/main/README.de.md) | [Русский](https://github.com/ada87/dsh-hello/blob/main/README.ru.md) | [Português](https://github.com/ada87/dsh-hello/blob/main/README.pt.md)

[![npm version](https://img.shields.io/npm/v/dsh-hello?color=3d7bfd)](https://www.npmjs.com/package/dsh-hello)
[![license](https://img.shields.io/npm/l/dsh-hello?color=3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/LICENSE)
[![dsh](https://img.shields.io/badge/dsh-0.2.x-3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md)

1. **Vos sessions, partout.** Tous les espaces de travail, l'état d'exécution en direct, le nombre d'éléments en attente, les épinglés et les non lus, avec une recherche sur toute la liste.
2. **Répondez sans ouvrir le portable.** Suivez la sortie, mettez un message en file derrière le tour en cours ou interrompez l'agent en pleine exécution.
3. **Validez les appels d'outils et répondez aux questions.** Autorisez une fois, autorisez l'outil pour la session ou refusez, avec un aperçu des commandes, des diffs et des URL.
4. **Un vrai terminal et l'espace de travail.** Ouvrez un PTY dans le dossier de la session, prévisualisez le code, Markdown, PDF et Office, et parcourez les médias de la session.
5. **Des notifications quand vous partez.** FCM/APNs en option, ou des webhooks vers WeCom, ntfy, Bark et ServerChan sans services Google.
6. **Connexion directe.** L'app parle à votre propre Host via ce plugin : sans compte, sans relais, un jeton par appareil.

![DSH Hello sur tablette et téléphone](https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/tablet-phone.png)

## Installation

Ouvrez **Extensions → Ajouter une extension**, saisissez `dsh-hello` et installez. Redémarrez `dsh web` si le terminal le demande.

| 1. Extensions | 2. Ajouter une extension |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-plugins.png" width="420" alt="Ouvrir les extensions"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-add.png" width="420" alt="Ajouter dsh-hello"> |

Ouvrez ensuite **Réglages → DSH Hello**. La page affiche un code d'appairage à quatre chiffres et un QR code.

| 3. Réglages | 4. Appairer le téléphone |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-settings.png" width="300" alt="Menu des réglages"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-pair.png" width="300" alt="Code d'appairage et QR code"> |

En ligne de commande :

```sh
dsh plugin --profile web add dsh-hello
# redémarrez dsh web si le résultat le demande
```

## Appairer le téléphone

Ouvrez l'app, puis **Connexion → Ajouter un serveur → Appairage par plugin**, et scannez le QR code ou saisissez le code.

- Le code est **à usage unique** par défaut et expire après cinq minutes ; les Réglages proposent les modes **Permanent** et **Verrouillé**.
- Chaque appareil reçoit son propre jeton et peut être renommé ou révoqué dans **Réglages → DSH Hello**.
- Quatre chiffres sont pratiques mais peu entropiques. Gardez dsh sur un LAN de confiance ou Tailscale, ou augmentez la longueur du code avant de l'exposer à internet.

## Utilisation

- **Sessions** : le tiroir regroupe les sessions par espace de travail et affiche l'état, les validations en attente et le poids des non lues.
- **Chat** : lisez la conversation, mettez en file ou interrompez, changez de modèle et bifurquez un tour terminé.
- **Validations et questions** : répondez depuis le téléphone avec des aperçus de commandes, diffs, URL ou chemins.
- **Terminal, fichiers et médias** : un vrai shell dans le dossier de la session, du code coloré, des documents prévisualisables et des images classées par mois.
- **Automatisations** : consultez les tâches planifiées, exécutez-en une, mettez-la en pause ou lisez l'historique des livraisons.
- **Réglages → DSH Hello** : code d'appairage, verrouillage, politique de validation et table des appareils.

| Sessions | Chat | Terminal |
|:--:|:--:|:--:|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/sessions.png" width="220" alt="Liste des sessions"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/chat.png" width="220" alt="Chat et appels d'outils"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/terminal.png" width="220" alt="Terminal"> |
| **Fichiers** | **Médias** | **Automatisations** |
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/files.png" width="220" alt="Fichiers de l'espace de travail"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/media.png" width="220" alt="Médias de la session"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/automation.png" width="220" alt="Tâche planifiée"> |

## Prérequis

- dsh **0.2.2 – 0.2.x** sur le Host, avec le profil `web`.
- L'app **DSH Hello** pour Android et iOS : <https://dsh.xdnote.com/>. C'est un client tiers, sans lien avec DeepSeek.
- HTTPS ou Tailscale en dehors d'un réseau de confiance. Le HTTP en clair est un choix assumé et l'app avertit avant l'appairage.

## Documentation

- [Référence](https://github.com/ada87/dsh-hello/blob/main/docs/REFERENCE.md) : configuration, API HTTP, notifications, sécurité et développement.
- [Compatibilité](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md) : versions de dsh testées et fenêtre de support.
- [Extension](https://github.com/ada87/dsh-hello/blob/main/docs/EXTENDING.md) : configurer, étendre avec une extension ou forker.

MIT
