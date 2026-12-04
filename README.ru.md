# DSH Hello

[English](https://github.com/ada87/dsh-hello/blob/main/README.md) | [中文](https://github.com/ada87/dsh-hello/blob/main/README.zh.md) | [日本語](https://github.com/ada87/dsh-hello/blob/main/README.ja.md) | [Español](https://github.com/ada87/dsh-hello/blob/main/README.es.md) | [Français](https://github.com/ada87/dsh-hello/blob/main/README.fr.md) | [Deutsch](https://github.com/ada87/dsh-hello/blob/main/README.de.md) | Русский | [Português](https://github.com/ada87/dsh-hello/blob/main/README.pt.md)

[![npm version](https://img.shields.io/npm/v/dsh-hello?color=3d7bfd)](https://www.npmjs.com/package/dsh-hello)
[![license](https://img.shields.io/npm/l/dsh-hello?color=3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/LICENSE)
[![dsh](https://img.shields.io/badge/dsh-0.2.x-3d7bfd)](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md)

1. **Сессии всегда с собой.** Все рабочие пространства, живой статус, число ожидающих, закреплённые и непрочитанные сессии, поиск по всему списку.
2. **Ответ без ноутбука.** Следите за выводом, ставьте сообщение в очередь после текущего хода или вмешивайтесь прямо во время хода.
3. **Подтверждения и ответы на вопросы.** Разрешить один раз, разрешить инструмент для сессии или отклонить; с предпросмотром команды, diff и URL.
4. **Настоящий терминал и рабочее пространство.** Откройте PTY в каталоге сессии, просматривайте код, Markdown, PDF и Office, листайте медиа сессии.
5. **Уведомления, когда вы уходите.** Опционально FCM/APNs или вебхуки в WeCom, ntfy, Bark и ServerChan без сервисов Google.
6. **Прямое подключение.** Приложение общается с вашим Host через этот плагин: без аккаунта, без посредника, один токен на устройство.

![DSH Hello на планшете и телефоне](https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/tablet-phone.png)

## Установка

Откройте **Плагины → Добавить плагин**, введите `dsh-hello` и установите. Перезапустите `dsh web`, если терминал попросит.

| 1. Плагины | 2. Добавить плагин |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-plugins.png" width="420" alt="Открыть плагины"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-add.png" width="420" alt="Добавить dsh-hello"> |

Затем откройте **Настройки → DSH Hello**. Страница покажет четырёхзначный код сопряжения и QR-код.

| 3. Настройки | 4. Сопряжение телефона |
|---|---|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-settings.png" width="300" alt="Меню настроек"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/install-pair.png" width="300" alt="Код сопряжения и QR-код"> |

Из командной строки:

```sh
dsh plugin --profile web add dsh-hello
# перезапустите dsh web, если результат попросит
```

## Сопряжение телефона

Откройте приложение и перейдите в **Подключение → Добавить сервер → Сопряжение через плагин**, отсканируйте QR-код или введите код.

- По умолчанию код **одноразовый** и истекает через пять минут; в настройках есть режимы **Постоянный** и **Заблокирован**.
- У каждого устройства свой токен; его можно переименовать или отозвать в **Настройки → DSH Hello**.
- Четыре цифры удобны, но легко подбираются. Держите dsh в доверенной локальной сети или Tailscale либо увеличьте длину кода перед публикацией в интернет.

## Использование

- **Сессии**: панель группирует сессии по рабочим пространствам и показывает статус, ожидающие подтверждения и вес непрочитанного.
- **Чат**: читайте переписку, ставьте в очередь или вмешивайтесь, меняйте модель и ответвляйте завершённый ход.
- **Подтверждения и вопросы**: отвечайте с телефона с предпросмотром команды, diff, URL или пути к файлу.
- **Терминал, файлы и медиа**: настоящая оболочка в папке сессии, подсветка кода, предпросмотр документов и изображения по месяцам.
- **Автоматизации**: просматривайте запланированные задачи, запускайте сейчас, приостанавливайте или читайте историю доставки.
- **Настройки → DSH Hello**: код сопряжения, блокировка, политика подтверждений и список устройств.

| Сессии | Чат | Терминал |
|:--:|:--:|:--:|
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/sessions.png" width="220" alt="Список сессий"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/chat.png" width="220" alt="Чат с вызовами инструментов"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/terminal.png" width="220" alt="Терминал"> |
| **Файлы** | **Медиа** | **Автоматизации** |
| <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/files.png" width="220" alt="Файлы рабочего пространства"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/media.png" width="220" alt="Медиа сессии"> | <img src="https://raw.githubusercontent.com/ada87/dsh-hello/main/docs/images/automation.png" width="220" alt="Запланированная задача"> |

## Требования

- dsh **0.2.2 – 0.2.x** на Host, с профилем `web`.
- Приложение **DSH Hello** для Android и iOS: <https://dsh.xdnote.com/>. Это сторонний клиент, не связанный с DeepSeek.
- HTTPS или Tailscale вне доверенной сети. Открытый HTTP — осознанный выбор; приложение предупреждает перед сопряжением.

## Документация

- [Справочник](https://github.com/ada87/dsh-hello/blob/main/docs/REFERENCE.md): конфигурация, HTTP API, push, безопасность и разработка.
- [Совместимость](https://github.com/ada87/dsh-hello/blob/main/docs/COMPATIBILITY.md): проверенные версии dsh и окно поддержки.
- [Расширение](https://github.com/ada87/dsh-hello/blob/main/docs/EXTENDING.md): настроить, расширить сопутствующим плагином или сделать форк.

MIT
