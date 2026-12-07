/**
 * Plugin configuration. Every tunable value is a configuration field so a
 * deployment can change it from `cordis.yml` without editing code.
 */
import Schema from '@deepseek-ai/schemastery'
import { normalizePairingCode } from './util.js'

export type WebhookFormat = 'wecom' | 'serverchan' | 'ntfy' | 'bark' | 'generic'

/** One outbound notification target, independent of the app push provider. */
export interface WebhookTarget {
  /** Label used in logs. */
  name: string
  /** Full endpoint, e.g. https://ntfy.sh/my-topic or a WeCom bot URL. */
  url: string
  format: WebhookFormat
}

export interface PushConfig {
  /** Push transport. `none` disables outbound notifications entirely. */
  provider: 'none' | 'fcm' | 'apns' | 'relay'
  /** Relay base URL, e.g. https://push.example.com. */
  relayUrl?: string
  /** Host token issued by the relay's /v1/hosts enrollment. */
  relayHostToken?: string
  /** FCM v1 service-account JSON (the whole JSON document as a string). */
  fcmServiceAccountJson?: string
  /** FCM project id; read from the service account when omitted. */
  fcmProjectId?: string
  /** APNs `.p8` private key contents (the whole PEM as a string). */
  apnsKey?: string
  /** APNs key id from the Apple developer portal. */
  apnsKeyId?: string
  /** APNs team id from the Apple developer portal. */
  apnsTeamId?: string
  /** APNs bundle topic, normally the iOS bundle id. */
  apnsTopic?: string
  /** APNs environment. */
  apnsEnvironment: 'sandbox' | 'production'
  /** Whether a turn-end notification is sent. */
  notifyTurnEnd: boolean
  /** Whether approval requests are pushed. */
  notifyApproval: boolean
  /** Whether user questions are pushed. */
  notifyQuestion: boolean
  /** Outbound webhooks; they work even when the app push provider is `none`. */
  webhooks: WebhookTarget[]
  /** Minimum gap between two sends to one target for the same kind. */
  webhookCooldownMs: number
  /** `minimal` keeps conversation text out of the body. */
  webhookContent: 'minimal' | 'standard'
}

export type InteractionTarget = 'phone-first' | 'browser-first' | 'browser-only'

export interface Config {
  /** Base path for every route this plugin registers. No trailing slash. */
  basePath: string
  /**
   * Extra authorities admitted by the Host-header check, as `host` or
   * `host:port`. Pairing always records the authority a device paired through;
   * loopback and the listener's own bind address are always admitted.
   */
  allowedHosts: string[]
  /**
   * Refuse plain-HTTP device traffic from non-loopback peers. TLS is normally
   * terminated by a reverse proxy; set this only when the Host itself serves
   * TLS and you want the plugin to enforce it.
   */
  requireSecure: boolean
  /**
   * Bind authenticated requests to a known Host authority. The default is
   * false: a valid device token is the boundary, so changing IP, port, or
   * tunnel keeps the pairing. Set true for an extra pre-routing fence.
   */
  strictHostCheck: boolean
  /** One-time pairing code lifetime in milliseconds. */
  pairingTtlMs: number
  /** Number of digits in a generated pairing code (4 by default). */
  pairingCodeLength: number
  /** Failed pairing attempts allowed per client address inside the TTL. */
  pairingMaxAttempts: number
  /** Fixed pairing code for local testing. Omit in normal deployments. */
  pairingCode?: string
  /**
   * Allow loopback callers to use `/admin/*` and `/pair/code` without a dsh
   * browser session. Only for local scripts or a headless Host without the
   * `connection` service; leave false in normal deployments.
   */
  adminAllowLoopback: boolean
  /** Print the current pairing code and QR at activation. */
  logPairingCode: boolean
  /**
   * Where approvals and user questions go while this plugin is loaded.
   *
   * dsh dispatches both through one agent-scoped waterfall, so exactly one
   * answerer sees a request: whoever holds it first. This switch decides who
   * that is. The admin page offers the same three choices as Default, DSH
   * first and Device first.
   * - `browser-only` (Default): this plugin never answers - dsh behaves as if
   *   it were not installed - and the app only shows a prompt that opens the
   *   Web UI.
   * - `browser-first` (DSH first): a live web UI always answers; the app holds
   *   only when no browser is connected (phone-only, on the go).
   * - `phone-first` (Device first): the app holds requests while it is in the
   *   foreground; anything else falls through to dsh's own listeners.
   */
  interactionTarget: InteractionTarget
  /** How long an approval request is held for the app before delegation. */
  approvalWaitTimeoutMs: number
  /** How long a user question is held for the app before delegation. */
  questionWaitTimeoutMs: number
  /**
   * Allow an app to answer `always` for one tool in one session. dsh itself
   * only has one-shot grants, so this is a process-local convenience grant and
   * disappears when the Host restarts.
   */
  allowSessionWideGrants: boolean
  /**
   * Expose authenticated debug routes that create synthetic approvals and
   * questions. Disabled by default; use it to exercise the phone UI without a
   * model/tool call, then turn it off.
   */
  enableDebugRoutes: boolean
  /** Maximum JSON request body in bytes. */
  maxBodyBytes: number
  /** Rate-limit window in milliseconds. */
  rateLimitWindowMs: number
  /** Maximum requests per client address inside one rate-limit window. */
  rateLimitMax: number
  /** SemVer range of dsh runtimes this plugin supports. */
  dshVersionRange: string
  /** Push configuration. */
  push: PushConfig
}

export const Config: Schema<Config> = Schema.object({
  basePath: Schema.string().default('/dsh-hello'),
  allowedHosts: Schema.array(Schema.string()).default([]),
  requireSecure: Schema.boolean().default(false),
  strictHostCheck: Schema.boolean().default(false),
  pairingTtlMs: Schema.number().default(5 * 60 * 1000),
  pairingCodeLength: Schema.number().default(4),
  pairingMaxAttempts: Schema.number().default(8),
  pairingCode: Schema.string(),
  adminAllowLoopback: Schema.boolean().default(false),
  logPairingCode: Schema.boolean().default(true),
  interactionTarget: Schema.union(['phone-first', 'browser-first', 'browser-only'] as const).default('browser-only'),
  approvalWaitTimeoutMs: Schema.number().default(2 * 60 * 1000),
  questionWaitTimeoutMs: Schema.number().default(2 * 60 * 1000),
  allowSessionWideGrants: Schema.boolean().default(true),
  enableDebugRoutes: Schema.boolean().default(false),
  maxBodyBytes: Schema.number().default(64 * 1024),
  rateLimitWindowMs: Schema.number().default(60 * 1000),
  rateLimitMax: Schema.number().default(240),
  /** SemVer range of dsh runtimes this plugin supports. */
  dshVersionRange: Schema.string().default('>=0.2.2-0 <0.3.0'),
  push: Schema.object({
    provider: Schema.union(['none', 'fcm', 'apns', 'relay'] as const).default('none'),
    relayUrl: Schema.string(),
    relayHostToken: Schema.string(),
    fcmServiceAccountJson: Schema.string(),
    fcmProjectId: Schema.string(),
    apnsKey: Schema.string(),
    apnsKeyId: Schema.string(),
    apnsTeamId: Schema.string(),
    apnsTopic: Schema.string(),
    apnsEnvironment: Schema.union(['sandbox', 'production'] as const).default('production'),
    notifyTurnEnd: Schema.boolean().default(true),
    notifyApproval: Schema.boolean().default(true),
    notifyQuestion: Schema.boolean().default(true),
    webhooks: Schema.array(Schema.object({
      name: Schema.string().default('webhook'),
      url: Schema.string().required(),
      format: Schema.union(['wecom', 'serverchan', 'ntfy', 'bark', 'generic'] as const).default('generic'),
    })).default([]),
    webhookCooldownMs: Schema.number().default(60 * 1000),
    webhookContent: Schema.union(['minimal', 'standard'] as const).default('minimal'),
  }).default({}),
})

/** Structural type check for the configuration Cordis passes to apply(). */
export function normalizeConfig(input: Partial<Config> | undefined): Config {
  const raw = (input ?? {}) as Partial<Config>
  const push = { ...(raw.push ?? {}) } as Partial<PushConfig>
  const config: Config = {
    basePath: normalizeBasePath(raw.basePath ?? '/dsh-hello'),
    allowedHosts: (raw.allowedHosts ?? []).map(value => value.trim().toLowerCase()).filter(Boolean),
    requireSecure: raw.requireSecure ?? false,
    strictHostCheck: raw.strictHostCheck ?? false,
    pairingTtlMs: raw.pairingTtlMs ?? 5 * 60 * 1000,
    pairingCodeLength: raw.pairingCodeLength ?? 4,
    pairingMaxAttempts: raw.pairingMaxAttempts ?? 8,
    adminAllowLoopback: raw.adminAllowLoopback ?? false,
    logPairingCode: raw.logPairingCode ?? true,
    interactionTarget: raw.interactionTarget ?? 'browser-only',
    approvalWaitTimeoutMs: raw.approvalWaitTimeoutMs ?? 2 * 60 * 1000,
    questionWaitTimeoutMs: raw.questionWaitTimeoutMs ?? 2 * 60 * 1000,
    allowSessionWideGrants: raw.allowSessionWideGrants ?? true,
    enableDebugRoutes: raw.enableDebugRoutes ?? false,
    maxBodyBytes: raw.maxBodyBytes ?? 64 * 1024,
    rateLimitWindowMs: raw.rateLimitWindowMs ?? 60 * 1000,
    rateLimitMax: raw.rateLimitMax ?? 240,
    dshVersionRange: raw.dshVersionRange ?? '>=0.2.2-0 <0.3.0',
    push: {
      provider: push.provider ?? 'none',
      relayUrl: push.relayUrl,
      relayHostToken: push.relayHostToken,
      fcmServiceAccountJson: push.fcmServiceAccountJson,
      fcmProjectId: push.fcmProjectId,
      apnsKey: push.apnsKey,
      apnsKeyId: push.apnsKeyId,
      apnsTeamId: push.apnsTeamId,
      apnsTopic: push.apnsTopic,
      apnsEnvironment: push.apnsEnvironment ?? 'production',
      notifyTurnEnd: push.notifyTurnEnd ?? true,
      notifyApproval: push.notifyApproval ?? true,
      notifyQuestion: push.notifyQuestion ?? true,
      webhooks: (push.webhooks ?? []).map(target => ({
        name: target.name ?? 'webhook',
        url: target.url.trim(),
        format: target.format ?? 'generic',
      })).filter(target => target.url.length > 0),
      webhookCooldownMs: push.webhookCooldownMs ?? 60 * 1000,
      webhookContent: push.webhookContent ?? 'minimal',
    },
  }
  if (raw.pairingCode !== undefined) {
    const code = normalizePairingCode(raw.pairingCode)
    if (!/^[A-Z0-9]{4,32}$/.test(code)) {
      throw new Error('dsh-hello: pairingCode must be 4-32 letters/digits (dashes and spaces are ignored)')
    }
    config.pairingCode = code
  }
  if (!Number.isFinite(config.pairingTtlMs) || config.pairingTtlMs < 1000) {
    throw new Error('dsh-hello: pairingTtlMs must be at least 1000 ms')
  }
  if (!Number.isInteger(config.pairingCodeLength) || config.pairingCodeLength < 4 || config.pairingCodeLength > 32) {
    throw new Error('dsh-hello: pairingCodeLength must be an integer from 4 to 32')
  }
  if (!Number.isFinite(config.maxBodyBytes) || config.maxBodyBytes < 1024) {
    throw new Error('dsh-hello: maxBodyBytes must be at least 1024')
  }
  if (config.interactionTarget !== 'phone-first' && config.interactionTarget !== 'browser-first' && config.interactionTarget !== 'browser-only') {
    throw new Error('dsh-hello: interactionTarget must be phone-first, browser-first, or browser-only')
  }
  return config
}

function normalizeBasePath(value: string): string {
  const trimmed = value.trim()
  if (!trimmed.startsWith('/')) throw new Error('dsh-hello: basePath must start with "/"')
  const withoutTrailing = trimmed.replace(/\/+$/, '')
  if (withoutTrailing.length === 0) throw new Error('dsh-hello: basePath may not be "/"')
  return withoutTrailing
}

export const defaultPushConfig: PushConfig = {
  provider: 'none',
  apnsEnvironment: 'production',
  notifyTurnEnd: true,
  notifyApproval: true,
  notifyQuestion: true,
  webhooks: [],
  webhookCooldownMs: 60 * 1000,
  webhookContent: 'minimal',
}

