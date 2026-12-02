# DSH Hello connection troubleshooting

You are the dsh agent reading this because a phone cannot connect to DSH Hello.
Diagnose before changing anything. The goal is a phone that can open
`http(s)://<host>:<port>/dsh-hello/health` and then pair in the app.

UI labels and quoted messages below are examples. Both dsh and the app are
localized, so match them by meaning in the user's language, not by the literal
Chinese or English text.

**Start here:** parse the prompt URL → check `/dsh-hello/health` on the Host →
check it from the phone browser → fix the first failing layer. Do not start with
pairing or config changes.

## 0. Ground rules

- Exhaust read-only detection before changing anything. Ask before installing a tool, editing a config file, changing a firewall, or restarting dsh.
- Prefer the smallest change and the software already on the machine. Do not install a second tunnel when an existing one can work.
- Before editing a config file, back it up and tell the user how to restore it if dsh no longer starts.
- Change one thing at a time and re-test. If it does not help, roll it back before trying the next.
- Never disable TLS or expose plain HTTP to the public internet just to make a first connection work.
- The desktop renderer URL `dsh-app://app/...` is internal. Never give it to the phone.
- If the user only needs the computer (no phone), stop: no connection change is required.

**Most personal setups are plain HTTP on a LAN.** If the phone is on the same
Wi-Fi, start with 4A. The plugin's advanced options (`allowedHosts`,
`strictHostCheck`, `requireSecure`, rate limits) are config-only with safe
defaults; ignore them unless the error explicitly points there.

### Personal LAN recipe (recommended)

1. Computer: start `dsh web` with the LAN address, e.g. `dsh web --host 192.168.1.20`.
2. Phone browser: open `http://192.168.1.20:<port>/dsh-hello/health`; expect `200`.
3. Phone app: add `http://192.168.1.20:<port>` and pair.
4. No TLS, no proxy, no `allowedHosts` change is needed.

If this fails, check the bind address, firewall, and Wi-Fi AP isolation first.

### Least-change policy

Prefer, in order:

1. **Use what already works** — existing LAN IP, existing VPN/tunnel, existing proxy. Change nothing.
2. **Change the dsh start command only** — `--host`, `--port`. No new software.
3. **Reuse software already installed or running** — Tailscale, EasyTier, ZeroTier, frp, nginx, Caddy, cloudflared, ngrok.
4. **Change one existing config entry** — for example the desktop `webserver.port`, with a backup.
5. **Install one new tool only when 1–4 are impossible.** Ask first, and prefer the smallest, most reversible option.

For every change, record: detected facts, why the cheaper step cannot work, the exact change, and the rollback. One change per round.

### Environment decides the path

| Detected environment | Start with |
|---|---|
| Web profile, phone on the same LAN | 4A: use the existing LAN bind, or restart with `--host <LAN IP>` if loopback-only |
| Web profile, phone remote, Tailscale/EasyTier/ZeroTier already running | use the existing virtual IP or serve mode |
| Web profile, phone remote, frpc/cloudflared/nginx already running | reuse the existing tunnel; fix path/SSE/Host |
| Web profile, public host with nginx/Caddy | add one location block; keep `/dsh-hello` |
| Desktop app, phone on the same LAN | desktop Host is loopback-only: a local tunnel is still required |
| Desktop app, Tailscale already installed | `tailscale serve` on the fixed port |
| Desktop app, no tunnel installed | ask before installing; Tailscale is usually the smallest option |
| WSL / Docker / VM | use the host or bridged address; do not hand the phone a guest-only IP |
| No sessions needed, PC only | stop; no change |

Ask only for decisions and phone-side facts: permission to edit/restart/install, whether the phone must leave the LAN, the phone network, and the exact error. Never ask for facts listed in section 1.

## 1. Detect locally first

Do not ask the user for facts you can obtain yourself. In particular, **never ask
"desktop app or `dsh web`?", "what port?", "what is your LAN IP?", or "what does
the browser address bar show?"** — inspect the host and the prompt, then report
what you found.

### 1.0 The prompt URL is evidence

Parse the `{url}` in the prompt the user sent you:

| Prompt URL shape | Meaning |
|---|---|
| `dsh-app://app/...` | Desktop renderer; older builds exposed this. The phone cannot use it. |
| `http://127.0.0.1...` / `http://localhost...` | Loopback. This is the desktop host or a loopback-only web launch; the phone cannot use it. |
| `http://192.168.x.x...`, `10.x.x.x`, `172.16-31.x.x` | Private LAN address. The phone must be on the same LAN or VPN. |
| `https://domain...` / `http://public-ip...` | Reverse proxy, tunnel, or public exposure. Check DNS, TLS, and the proxy. |

The port and `/dsh-hello` base path are also in that URL. Use them for the local
health check. Do not ask the user which case applies; the prompt already shows it.
Current builds rewrite the desktop case to the desktop host's real loopback
origin, so `127.0.0.1` in the prompt means "the host is on the same computer",
not "the phone should use 127.0.0.1".

### 1.1 Launch mode

- Desktop app: the host runs under Electron's Node mode, so
  `ELECTRON_RUN_AS_NODE=1` is set, and the process tree contains
  `dsh-desktop-host`.
- `dsh web`: the process tree contains `@deepseek-ai/dsh/lib/bin.js web` (or the
  `dsh web` launcher), and `ELECTRON_RUN_AS_NODE` is absent.

Inspect the ancestor process and its command line:

```sh
# Windows
Get-CimInstance Win32_Process | Where-Object {
  $_.CommandLine -match 'dsh-desktop-host|dsh[\\/]lib[\\/]bin\.js'
} | Select-Object ProcessId, CommandLine

# Linux / macOS
ps -eo pid,args | grep -E 'dsh-desktop-host|dsh/lib/bin.js'
```

The environment marker is inherited by plugin children, so this also works:

```sh
# Windows
$env:ELECTRON_RUN_AS_NODE
# Linux / macOS
printenv ELECTRON_RUN_AS_NODE
```

### 1.2 Bind address and port

Read the active profile's `cordis.patch.yml`:

- Web: `~/.dsh/profiles/web/cordis.patch.yml`
- Desktop: `~/.dsh/profiles/desktop/cordis.patch.yml`

Look for `id: webserver` and its `host` / `port`. If the port is `0` or absent
(the desktop default is a random port), find the dsh host process from 1.1 and
list its TCP listeners:

```sh
# Windows; use the host PID found above
Get-NetTCPConnection -OwningProcess <host-pid> -State Listen

# Linux / macOS
ss -ltnp | grep <host-pid>
```

Then confirm the plugin from the computer:

```sh
curl -i http://127.0.0.1:<port>/dsh-hello/health
```

The response's `origin`, `host`, and `port` confirm what the Host is serving.

### 1.3 Network interfaces and topology

Enumerate non-internal IPv4 addresses; do not ask the user for their IP:

```sh
node -e "const os=require('os'); for (const [name,list] of Object.entries(os.networkInterfaces())) for (const a of list||[]) if (a.family==='IPv4' && !a.internal) console.log(name, a.address)"
```

Pick the address on the same network as the phone. Ignore Docker, WSL, VM-only,
and VPN interfaces unless the phone is on that network. If the Host runs inside
WSL, Docker, or a VM, the guest IP is not necessarily the LAN IP; find the
host-side or bridged address instead.

### 1.4 Firewall and listener scope

The listener address from 1.2 already tells you whether the port is loopback-only
or bound to the LAN address. Then check the local firewall:

```sh
# Windows
Get-NetFirewallProfile | Select-Object Name, Enabled

# Linux
ufw status verbose 2>/dev/null
firewall-cmd --list-all 2>/dev/null
nft list ruleset 2>/dev/null | head -80

# macOS
/usr/libexec/ApplicationFirewall/socketfilterfw --getglobalstate
```

A cloud security group is not visible from the host; check it only when the Host
is a cloud VM and the local checks pass.

### 1.5 Proxy, tunnel, and exposure

Detect what is running on this computer:

```sh
tailscale status
tailscale serve status
# Windows
Get-Process | Where-Object { $_.ProcessName -match 'nginx|caddy|cloudflared|ngrok|frpc' }
Get-NetTCPConnection -State Listen | Where-Object LocalPort -in 80,443
# Linux / macOS
ps -eo pid,args | grep -E 'nginx|caddy|cloudflared|ngrok|frpc'
ss -ltnp | grep -E ':(80|443)\b'
```

Also check `HTTP_PROXY`, `HTTPS_PROXY`, `NO_PROXY`, and reverse-proxy config
files reachable from the host. If no local proxy or tunnel exists, the one
thing you cannot see is router/NAT port forwarding — ask about that only if the
phone is outside the LAN.

### 1.6 Plugin health, logs, and settings

```sh
curl -s http://127.0.0.1:<port>/dsh-hello/health
```

Use the response:

- `dshCompatible: false` — version mismatch; not a network problem.
- `pairingOpen: false` — pairing is locked; new phones are refused.
- `pairingFixed` — a permanent code is in force.
- `deviceCount` — whether any device has ever paired.
- `origin`, `host`, `port` — what the Host is actually serving.

Read the profile's plugin entry only when a status points there: `basePath`
(404), `allowedHosts`/`strictHostCheck` (403), `requireSecure` (426). Do not
change these for a plain LAN setup.

If a device is paired, its recorded `authorities`, `platform`, and `appVersion`
are in the Settings page / admin data; do not ask for them again.

In the dsh startup log, `[dsh-hello]` lines confirm: route mount, listening
origin, pairing code, version check, and request failures. A `404` means the
path/basePath is wrong; `503 connect-doc-unavailable` means the installed package
is missing `connect.md`.

### 1.7 Versions

- dsh: `dsh --version`, or `dshVersion` from `/dsh-hello/health`.
- Plugin: `version` from `/dsh-hello/health` or its `package.json`.
- App: the paired-device table may show `appVersion`; otherwise ask only if it
  matters for the failure.

## 2. Report first, ask only what cannot be detected

Before asking anything, state the detected facts, for example:

> You are running the desktop app on port 3080, LAN address 192.168.1.20, and no
> local proxy or tunnel is running. Is your phone on the same Wi-Fi?

Prefer **one focused question** (or the six symptom choices in 2.1) over a long
questionnaire, and never ask again for something section 1 can detect. Ask only
the remaining unknowns:

1. **Where is the phone?** Same Wi-Fi/LAN, mobile data, another network, VPN?
   The Host cannot see the phone's network.
2. **What exactly fails on the phone?** DNS error, timeout, certificate
   warning, 401/403/426/429, or "connected but no sessions".
3. **Anything configured outside this computer?** Router port forwarding,
   external tunnel, DNS, or a firewall rule not visible from the host.
4. **Phone OS / app version**, only when it is not in the paired-device table.

### 2.1 Phone symptom map (app-dsh)

The app's six symptom choices correspond to these real states. **The app is
localized by the user's app/OS language.** Strings in parentheses are Chinese
(`zh`) examples for recognition — match the state and meaning, not the literal
text.

| User reports | What app-dsh actually does | First check |
|---|---|---|
| Spinner / connection timeout | States: onboarding discovery timeout after 12 s; live-event handshake timeout after 10 s; ordinary API timeout after 20 s. zh examples: `连接超时`, `服务器没有响应（连接超时）`, `连不上服务器：检查手机网络和服务器地址后重试`. | Server running, port, firewall, VPN, wrong host |
| Cannot connect / DNS error | Onboarding's `/manifest.webmanifest` fetch failed → a "connect failed" message with detail (`Network request failed`, native DNS text). A reachable non-dsh server → a "not a dsh service" message. A loopback address is rejected with its own message. zh examples: `无法连接服务器：<detail>`, `这里没有 dsh 服务（manifest ...）`. | URL, DNS, port; test `/manifest.webmanifest`; never use `127.0.0.1` |
| Certificate / HTTPS warning | TLS fails before HTTP. The app has no dedicated certificate screen and may collapse native SSL errors into a "connect failed" or "cannot read plugin state" message. zh examples: `无法连接服务器`, `无法读取插件状态`. | Trusted certificate, matching hostname, no self-signed cert; or Tailscale / LAN |
| Connected but no sessions (blank) | Drawer states: not connected, empty list, no archived sessions, no sessions with tag X, no search matches, archive state unsupported. zh examples: `DSH 暂不可达…`, `还没有会话…`, `没有已归档的会话`, `没有带「x」标签的会话`, `没有匹配的会话`, `当前服务器插件还没有返回归档状态`. Older app builds did not render `sessionsError`, so a failed `/dsh-hello/sessions` also looked like `还没有会话`; current builds show the error. | Call `/dsh-hello/sessions` with the device token; clear workspace/tag/archive filters; check plugin version and feature flags |
| Pairing code error / new devices refused | Host codes `pair-invalid`, `pair-expired`, `pair-locked`, `pair-rate-limited`. Current builds localize all four; older builds localized only the locked case and might show the Host's English message. Health 404 → "plugin missing". zh examples: `这台主机已暂停新设备配对…`, `找到了 DSH，但没有检测到 dsh-hello 插件`. | Code age (5 min), lock, attempt limit (429), plugin installed, code belongs to this Host |
| 401 / 403 / 426 / 429 | After pairing, app maps `unauthenticated` → token revoked, `host-refused` → Host/allowedHosts, `tls-required` → HTTPS, `rate-limited` → slow down. During onboarding the same status often appears as a health-check HTTP failure or a "not a dsh service" manifest message. zh examples: `插件健康检查失败（HTTP xxx）`, `这里没有 dsh 服务（manifest 返回 xxx）`. | Status-code list in section 5; 403 also check proxy Host header |
| Phone offline | The phone's own network is offline; the app has not reached the Host at all. zh example: `本机没有网络`. | Phone Wi-Fi/mobile data, VPN, airplane mode |
| Web UI opens but the app cannot connect | The browser may accept a certificate or proxy path that the app does not. | Compare the exact phone-browser URL with the app's server address |

If the phone opens `127.0.0.1` or `localhost`, stop: that address means "this
phone", not the computer. This is the most common mistake.

## 3. Define success before fixing

On the computer:

```sh
curl -i http://127.0.0.1:<port>/dsh-hello/health
```

Expect `200` with `"ok": true` and `"dshCompatible": true`.
If the plugin uses another `basePath`, replace `/dsh-hello`.

Then ask the user to open this in the **phone browser**:

```text
http://<computer LAN IP>:<port>/dsh-hello/health
```

- Phone gets `200`: networking is fine; debug the app, pairing, token, or version (section 5).
- Phone times out: bind address, firewall, LAN isolation, VPN, or the URL is wrong.
- Any other status or a certificate warning: see section 5.

Only after the phone browser sees `200` should you debug pairing.

## 4. Choose the deployment path

### A. Web profile, same LAN, no proxy

1. Check how dsh is bound:

   ```sh
   dsh web --help
   ```

   `--host` takes one concrete local IPv4/IPv6 address; wildcard addresses are rejected.
   If dsh already listens on a reachable LAN address, do not change the command; fix the URL or firewall instead.
2. If dsh is only on loopback, ask the user to restart it with the computer's LAN address:

   ```sh
   dsh web --host 192.168.1.20 --port 3080
   ```

   Replace the address with the computer's actual LAN IPv4. Ask before restarting.
3. Check the computer firewall and, on a cloud host, the security group, for the chosen port.
4. Check that the phone is on the same network and that guest Wi-Fi/AP isolation is off.
5. Phone URL: `http://<LAN IP>:<port>/dsh-hello/health`; then add the same address in the app.

Do not use `0.0.0.0` as `--host`; dsh rejects wildcard bind addresses.

### B. Web profile behind a reverse proxy or tunnel

1. Forward the `/dsh-hello/` path unchanged. Do not strip the prefix.
2. Preserve the original `Host` header. If the proxy rewrites it, expect `403 host-refused`.
3. Disable response buffering for SSE and raise read timeouts. Minimal nginx shape:

   ```nginx
   location /dsh-hello/ {
     proxy_pass http://127.0.0.1:3080;
     proxy_http_version 1.1;
     proxy_set_header Host $host;
     proxy_buffering off;
     proxy_read_timeout 3600s;
   }
   ```

4. Use a trusted TLS certificate. For a self-signed certificate, the app may refuse the connection.
5. If dsh must advertise a public URL, restart it with `--public-url https://example.com/` and, when the browser-trust fence rejects the authority, add `--trusted-host example.com` (repeatable).
6. If the plugin rejects the authority (`403 host-refused`), **re-pair through that domain first** — it records the authority without a config change. Add the domain to the existing `dsh-hello` entry's `allowedHosts` only when an old token must keep working. Defaults: empty list, `strictHostCheck` off.

Tailscale example (do not install it without consent):

```sh
tailscale serve --bg 3080
tailscale serve status
```

Use the HTTPS URL Tailscale prints, not a made-up `:3080` URL. The Tailscale daemon runs on the same computer, so it can reach `127.0.0.1:3080`.

### C. Desktop app

The desktop Host is designed to bind loopback only. The renderer loads from
`dsh-app://app/`, which is not a network address. A phone can never use it.

1. **Fix the port only if it is random.** If the profile already has a
   `webserver` entry with a non-zero port, skip this step and change nothing.
   Otherwise open **Settings → 打开配置文件 (Open config file)** and edit the
   profile's `cordis.patch.yml`. Back it up first. Add or merge this entry; do not
   create a duplicate `webserver` entry if one already exists:

   ```yaml
   - id: webserver
     name: "@deepseek-ai/dsh-host-webserver"
     config:
       host: 127.0.0.1
       port: 3080
       tls: null
       compression: gzip
       compressionLevel: 1
       compressionThresholdBytes: 1024
   ```

   Use another free port if 3080 is taken. Ask before restarting the app.
   If the app no longer starts, restore the backup and restart.

2. **Expose that loopback port to the phone only if the phone needs it.** The
   desktop Host must keep listening on `127.0.0.1`; a proxy on another machine
   cannot reach it. If the user only uses the desktop locally, stop here. Otherwise
   reuse a tunnel already installed; only install one with consent:

   ```sh
   tailscale serve --bg 3080
   tailscale serve status
   ```

   Then use the HTTPS URL Tailscale prints. Cloudflare Tunnel, ngrok, or a
   local nginx with TLS are equivalent options.

3. Verify the tunnel from the phone:

   ```text
   https://<tunnel-host>/dsh-hello/health
   ```

4. The Settings QR is generated from the request origin. In the desktop app
   that origin is the loopback address, so the QR may encode
   `http://127.0.0.1:3080/dsh-hello`, which the phone cannot use. Add the
   tunnel URL manually in the app instead of scanning the QR.

### D. Web profile, phone outside the LAN

A private LAN address will not work from mobile data or another network.
Use a tunnel with HTTPS, or port-forward with TLS. Do not expose plain HTTP;
the device token and pairing code would travel in clear text.

### E. Mesh VPNs and reverse tunnels

The plugin has no provider-specific integration. Any tool that gives the phone
an HTTP(S) origin to this Host works. Two common families:

| Family | Examples | What the user does |
|---|---|---|
| Mesh VPN / virtual LAN | Tailscale, EasyTier, ZeroTier | Join the phone to the same virtual network; use `http://<virtual-ip>:<port>` |
| Reverse tunnel / reverse proxy | frp, Cloudflare Tunnel, nginx, Caddy | Expose `127.0.0.1:<port>`; phone uses the tunnel URL |
| Router port forward + DDNS | — | Forward the port; use HTTP only on a trusted network, HTTPS for public |

Other mesh VPNs and transparent HTTP/TCP tunnels work the same way.

Compatibility requirements, whatever the tool:

- Forward `/dsh-hello/*` unchanged; do not strip the prefix.
- Pass `text/event-stream` without buffering or compression delays; keep the
  connection open (SSE heartbeats are every few seconds).
- Forward the `Authorization: Bearer ...` header unchanged.
- Keep the authority the phone uses. `allowedHosts` defaults to `[]` and
  `strictHostCheck` is `false`; pairing records the authority. Re-pair through a
  new tunnel domain, or add it to `allowedHosts` if an old token must keep working.
- For HTTPS, the phone must trust the certificate. A free tunnel usually provides
  a trusted certificate; a self-signed LAN certificate usually does not.

EasyTier:

- If it is not already installed, ask first. Join the computer and phone to the
  same network, then read the computer's virtual IP.
- Web profile: `dsh web --host <easytier-virtual-ip>` (a concrete local interface
  address), then use `http://<easytier-virtual-ip>:<port>`.
- Desktop app: its Host stays on `127.0.0.1`. Put a local forwarder bound to the
  EasyTier IP in front of it (nginx/socat), or use another tool with a serve mode.
- Mesh VPNs are L3, so SSE buffering is not an issue; the phone VPN must stay up.

frp:

- Use an `http` proxy with `customDomains` or a `tcp` proxy with `remotePort`.
- Disable frp transport compression for the SSE stream; test with
  `/dsh-hello/health` and then open a conversation.
- Pair through the frp domain/address so the Host authority is recorded.
- Terminate TLS with a trusted certificate; for a `tcp` proxy, the plugin can
  serve HTTPS itself with `--tls-cert` / `--tls-key`.

Caveats:

- **ngrok free** may show an HTML interstitial to non-browser clients; the app
  cannot add the skip header. Use a paid/custom domain or another tunnel.
- **Cloudflare Access** puts a login page in front of the app; the native client
  cannot authenticate there. Use a hostname without Access for the plugin path.

## 5. Pairing and token failures

- One-time code expires after five minutes; read the current code again.
- Locked mode refuses new devices; already paired devices keep working.
- Too many failed attempts return `429`; wait for the window to reset.
- A removed or revoked device returns `401`; remove the server in the app and pair again.
- After changing domain, port, or tunnel, re-pairing is usually faster than debugging the old token.
- `403 host-refused`: the request authority is not allowed. Re-pair through the new address first; add it to `allowedHosts` only for an old token, or fix the proxy's `Host` header.
- `426 tls-required`: `requireSecure` is on but the request is plain HTTP. Use HTTPS, or disable it only on a trusted LAN. If TLS terminates at a proxy, the plugin itself sees HTTP; keep `requireSecure` off unless the proxy forwards TLS to the plugin.

`403 host-refused` and `426 tls-required` only appear when a proxy/domain or
`requireSecure` is involved. For a plain LAN HTTP setup, they should not.

### Device removed in the plugin

This is the common "it worked, then stopped" case:

1. The app was connected and has a valid device token.
2. The user removes the device in **Settings → DSH Hello** on the computer, or
   reinstalls the plugin/clears its credentials.
3. The plugin closes the device's event streams. The app may keep cached session
   rows and show a disconnected banner (zh example: `连接已断开`).
4. `/dsh-hello/sessions` now returns `401 unauthenticated`; retrying alone never
   succeeds.

Check it with the stored device token:

```sh
curl -i -H "Authorization: Bearer <device-token>" \
  http://127.0.0.1:<port>/dsh-hello/sessions
```

A `401` here confirms the token was revoked. The fix is to remove the server in
the app and pair again with a fresh code. Current builds show the localized
"token revoked" hint (zh example: `配对令牌失效或已被撤销…`). If the user sees
only an empty list, confirm `/sessions` returns `401`.

What the app shows for these (localized; zh examples below):

| Server response | After pairing | During onboarding |
|---|---|---|
| `401 unauthenticated` | `配对令牌失效或已被撤销…` | `插件健康检查失败（HTTP 401）` |
| `403 host-refused` | `服务器拒绝了当前 Host：检查反代域名是否在 dsh-hello 的 allowedHosts 里` | `插件健康检查失败（HTTP 403）` |
| `426 tls-required` | `服务器要求 HTTPS…` | `插件健康检查失败（HTTP 426）` |
| `429 rate-limited` / `pair-rate-limited` | `请求太频繁：等一分钟再试…` | `插件健康检查失败（HTTP 429）`, or the Host's pairing-rate message |

## 6. Final checklist

- [ ] Phone browser shows `200` for `/dsh-hello/health`.
- [ ] The URL uses the computer's reachable address, not `127.0.0.1` or `dsh-app://`.
- [ ] Pairing code is current and pairing is not locked.
- [ ] The app server address matches the URL that returned `200`.
- [ ] TLS is trusted or the connection is on a trusted private network.
- [ ] If a proxy/tunnel is used, the path is unchanged and SSE is not buffered.
- [ ] The plugin and app versions are current.

If it still fails, collect:

- Phone model, OS, app version.
- dsh and plugin versions, the `/dsh-hello/health` response.
- The phone browser result for `/dsh-hello/health`.
- `[dsh-hello]` log lines.
- Whether a proxy, tunnel, VPN, Tailscale, or cloud security group is involved.
- The exact error text or HTTP status code.
