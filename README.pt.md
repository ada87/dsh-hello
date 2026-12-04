# DSH Hello

[English](https://github.com/ada87/dsh-hello/blob/main/README.md) | [中文](https://github.com/ada87/dsh-hello/blob/main/README.zh.md) | [日本語](https://github.com/ada87/dsh-hello/blob/main/README.ja.md) | [Español](https://github.com/ada87/dsh-hello/blob/main/README.es.md) | [Français](https://github.com/ada87/dsh-hello/blob/main/README.fr.md) | [Deutsch](https://github.com/ada87/dsh-hello/blob/main/README.de.md) | [Русский](https://github.com/ada87/dsh-hello/blob/main/README.ru.md) | Português

[![npm version](https://img.shields.io/npm/v/dsh-hello?color=3d7bfd)](https://www.npmjs.com/package/dsh-hello)
[![license](https://img.shields.io/npm/l/dsh-hello?color=3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/LICENSE)
[![dsh](https://img.shields.io/badge/dsh-0.2.x-3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md)

1. **Suas sessões, em qualquer lugar.** Todos os workspaces, estado de execução ao vivo, contagem de pendências, fixadas e não lidas, com busca em toda a lista.
2. **Responda sem abrir o notebook.** Acompanhe a saída, coloque uma mensagem na fila atrás do turno atual ou interrompa o agente no meio do turno.
3. **Aprove chamadas de ferramentas e responda perguntas.** Permita uma vez, permita a ferramenta para a sessão ou negue, com prévias de comando, diff e URL.
4. **Um terminal de verdade e o workspace.** Abra um PTY na pasta da sessão, veja código, Markdown, PDF e Office, e navegue pelas mídias da sessão.
5. **Notificações quando você sai.** FCM/APNs opcional, ou webhooks para WeCom, ntfy, Bark e ServerChan sem serviços do Google.
6. **Conexão direta.** O app fala com o seu próprio Host através deste plugin: sem conta, sem intermediário, um token por dispositivo.

![DSH Hello no tablet e no celular](https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/tablet-phone.png)

## Instalação

Abra **Plugins → Adicionar plugin**, digite `dsh-hello` e instale. Reinicie o `dsh web` se o terminal pedir.

| 1. Plugins | 2. Adicionar plugin |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-plugins.png" width="420" alt="Abrir plugins"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-add.png" width="420" alt="Adicionar dsh-hello"> |

Depois abra **Configurações → DSH Hello**. A página mostra um código de quatro dígitos e um QR code.

| 3. Configurações | 4. Parear o celular |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-settings.png" width="300" alt="Menu de configurações"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-pair.png" width="300" alt="Código de pareamento e QR code"> |

Pela linha de comando:

```sh
dsh plugin --profile web add dsh-hello
# reinicie o dsh web se o resultado pedir
```

## Parear o celular

Abra o app e vá em **Conexão → Adicionar servidor → Pareamento por plugin**, escaneie o QR code ou digite o código.

- O código é de **uso único** por padrão e expira em cinco minutos; nas Configurações há os modos **Permanente** e **Bloqueado**.
- Cada dispositivo recebe seu próprio token e pode ser renomeado ou revogado em **Configurações → DSH Hello**.
- Quatro dígitos são práticos, mas têm pouca entropia. Mantenha o dsh em uma LAN confiável ou no Tailscale, ou aumente o tamanho do código antes de expô-lo à internet.

## Uso

- **Sessões**: o painel agrupa as sessões por workspace e mostra estado, aprovações pendentes e peso de não lidas.
- **Chat**: leia a conversa, enfileire ou interrompa, troque de modelo e ramifique um turno concluído.
- **Aprovações e perguntas**: responda pelo celular com prévias de comando, diff, URL ou caminho de arquivo.
- **Terminal, arquivos e mídia**: um shell real na pasta da sessão, código com destaque, documentos visualizáveis e imagens agrupadas por mês.
- **Automações**: veja tarefas agendadas, execute agora, pause ou leia o histórico de entregas.
- **Configurações → DSH Hello**: código de pareamento, bloqueio, política de aprovação e tabela de dispositivos.

| Sessões | Chat | Terminal |
|:--:|:--:|:--:|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/sessions.png" width="220" alt="Lista de sessões"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/chat.png" width="220" alt="Chat com chamadas de ferramentas"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/terminal.png" width="220" alt="Terminal"> |
| **Arquivos** | **Mídia** | **Automações** |
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/files.png" width="220" alt="Arquivos do workspace"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/media.png" width="220" alt="Mídia da sessão"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/automation.png" width="220" alt="Tarefa agendada"> |

## Requisitos

- dsh **0.2.2 – 0.2.x** no Host, com o perfil `web`.
- O app **DSH Hello** para Android e iOS: <https://dsh.xdnote.com/>. É um cliente de terceiros, sem vínculo com o DeepSeek.
- HTTPS ou Tailscale fora de uma rede confiável. HTTP sem criptografia é uma escolha consciente e o app avisa antes de parear.

## Documentação

- [Referência](https://github.com/ada87/dsh-hello/blob/main/docs/REFERENCE.md): configuração, API HTTP, push, segurança e desenvolvimento.
- [Compatibilidade](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md): versões do dsh testadas e janela de suporte.
- [Extensão](https://github.com/ada87/dsh-hello/blob/main/docs/EXTENDING.md): configurar, estender com um plugin companheiro ou criar um fork.

MIT
