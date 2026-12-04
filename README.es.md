# DSH Hello

[English](https://github.com/ada87/dsh-hello/blob/main/README.md) | [中文](https://github.com/ada87/dsh-hello/blob/main/README.zh.md) | [日本語](https://github.com/ada87/dsh-hello/blob/main/README.ja.md) | Español | [Français](https://github.com/ada87/dsh-hello/blob/main/README.fr.md) | [Deutsch](https://github.com/ada87/dsh-hello/blob/main/README.de.md) | [Русский](https://github.com/ada87/dsh-hello/blob/main/README.ru.md) | [Português](https://github.com/ada87/dsh-hello/blob/main/README.pt.md)

[![npm version](https://img.shields.io/npm/v/dsh-hello?color=3d7bfd)](https://www.npmjs.com/package/dsh-hello)
[![license](https://img.shields.io/npm/l/dsh-hello?color=3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/LICENSE)
[![dsh](https://img.shields.io/badge/dsh-0.2.x-3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md)

1. **Tus sesiones, en todas partes.** Todos los espacios de trabajo, estado de ejecución en vivo, recuento de pendientes, fijadas y no leídas, con búsqueda en toda la lista.
2. **Responde sin abrir el portátil.** Sigue la salida, pon un mensaje en cola tras el turno actual o interrumpe al agente a mitad de turno.
3. **Aprueba llamadas y responde preguntas.** Permite una vez, permite la herramienta para la sesión o deniega, con vistas previas de comandos, diffs y URL.
4. **Una terminal real y el espacio de trabajo.** Abre un PTY en el directorio de la sesión, previsualiza código, Markdown, PDF y Office, y explora los medios de la sesión.
5. **Avisos cuando te vas.** FCM/APNs opcional, o webhooks a WeCom, ntfy, Bark y ServerChan sin servicios de Google.
6. **Conexión directa.** La app habla con tu propio Host a través de este plugin: sin cuenta, sin intermediario, un token por dispositivo.

![DSH Hello en tableta y móvil](https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/tablet-phone.png)

## Instalación

Abre **Complementos → Añadir complemento**, escribe `dsh-hello` e instala. Reinicia `dsh web` si la terminal lo pide.

| 1. Complementos | 2. Añadir complemento |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-plugins.png" width="420" alt="Abrir complementos"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-add.png" width="420" alt="Añadir dsh-hello"> |

Después abre **Ajustes → DSH Hello**. La página muestra un código de cuatro dígitos y un código QR.

| 3. Ajustes | 4. Emparejar el teléfono |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-settings.png" width="300" alt="Menú de ajustes"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-pair.png" width="300" alt="Código de emparejamiento y QR"> |

Desde la línea de comandos:

```sh
dsh plugin --profile web add dsh-hello
# reinicia dsh web si el resultado lo pide
```

## Empareja el teléfono

Abre la app, ve a **Conexión → Añadir servidor → Emparejamiento por plugin** y escanea el QR o escribe el código.

- El código es de **un solo uso** por defecto y caduca a los cinco minutos; en Ajustes puedes pasar a **Permanente** o **Bloqueado**.
- Cada dispositivo recibe su propio token y se puede renombrar o revocar en **Ajustes → DSH Hello**.
- Cuatro dígitos son cómodos pero tienen poca entropía. Mantén dsh en una LAN de confianza o Tailscale, o aumenta la longitud del código antes de exponerlo a internet.

## Uso

- **Sesiones**: el panel agrupa las sesiones por espacio de trabajo y muestra estado, aprobaciones pendientes y peso de no leídas.
- **Chat**: lee la conversación, pon en cola o interrumpe, cambia de modelo y bifurca un turno terminado.
- **Aprobaciones y preguntas**: responde desde el teléfono con vistas previas de comandos, diffs, URL o rutas.
- **Terminal, archivos y medios**: un shell real en la carpeta de la sesión, código con resaltado, documentos previsualizables e imágenes por mes.
- **Automatizaciones**: consulta tareas programadas, ejecuta una ahora, pausa o revisa el historial de entregas.
- **Ajustes → DSH Hello**: código de emparejamiento, bloqueo, política de aprobación y tabla de dispositivos.

| Sesiones | Chat | Terminal |
|:--:|:--:|:--:|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/sessions.png" width="220" alt="Lista de sesiones"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/chat.png" width="220" alt="Chat con llamadas a herramientas"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/terminal.png" width="220" alt="Terminal"> |
| **Archivos** | **Medios** | **Automatizaciones** |
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/files.png" width="220" alt="Archivos del espacio de trabajo"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/media.png" width="220" alt="Medios de la sesión"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/automation.png" width="220" alt="Tarea programada"> |

## Requisitos

- dsh **0.2.2 – 0.2.x** en el Host, con el perfil `web`.
- La app **DSH Hello** para Android e iOS: <https://dsh.xdnote.com/>. Es un cliente de terceros, sin relación con DeepSeek.
- HTTPS o Tailscale fuera de una red de confianza. El HTTP sin cifrar es una decisión deliberada y la app avisa antes de emparejar.

## Documentación

- [Referencia](https://github.com/ada87/dsh-hello/blob/main/docs/REFERENCE.md): configuración, API HTTP, notificaciones, seguridad y desarrollo.
- [Compatibilidad](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md): versiones de dsh probadas y ventana de soporte.
- [Ampliación](https://github.com/ada87/dsh-hello/blob/main/docs/EXTENDING.md): configurar, ampliar con un complemento o bifurcar.

MIT
