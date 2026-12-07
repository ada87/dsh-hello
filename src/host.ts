/**
 * Minimal structural view of the dsh Host services this plugin consumes.
 *
 * The plugin deliberately does not import dsh implementation modules at
 * runtime: the Host owns their instances, and a second copy loaded from the
 * plugin graph would be a different Cordis tree. Type-only imports keep the
 * build honest, while these shapes document exactly what the plugin needs.
 */

export interface AbortSignalLike {
  readonly aborted: boolean
  addEventListener(type: 'abort', listener: () => void, options?: { once?: boolean }): void
  removeEventListener(type: 'abort', listener: () => void): void
}

export interface HostRequest {
  method?: string
  url?: string
  headers: Record<string, string | string[] | undefined>
  socket?: { remoteAddress?: string; remotePort?: number }
  on(event: 'close' | 'aborted', listener: () => void): void
  off?(event: 'close' | 'aborted', listener: () => void): void
  resume?(): void
}

export interface HostResponse {
  statusCode: number
  headersSent: boolean
  setHeader(name: string, value: string | string[]): void
  writeHead(status: number, headers?: Record<string, string | string[]>): void
  write(chunk: string | Uint8Array): boolean
  end(chunk?: string | Uint8Array): void
  readonly writableEnded: boolean
  readonly destroyed?: boolean
  on(event: 'close' | 'error', listener: () => void): void
  flushHeaders?(): void
}

export interface WebRoute {
  kind: 'exact' | 'prefix'
  path: string
  handler: (req: HostRequest, res: HostResponse) => void | Promise<void>
  /**
   * dsh-hello owns its Host/Origin fence and device-token authentication, so
   * the route is explicitly anonymous at the Host layer. Without this the
   * Host's default `required` policy would demand a dsh browser Peer that a
   * native client or extension does not have.
   */
  auth?: 'anonymous'
}

export interface WebServerService {
  register(route: WebRoute): () => void
  readonly host?: string
  readonly port?: number
  readonly protocol?: 'http:' | 'https:'
  getOrigin?(): string
}

export interface SessionSummary {
  sessionId: string
  /**
   * Last time the user prompted this Session. Renaming, pinning, archiving and
   * assistant activity do not move it, so it is a stable sort/unread key.
   */
  updatedAt: number
  running: boolean
  agentAvailable: boolean
  blank: boolean
  parentSessionId?: string
  origin?: 'subagent'
  cwd?: string
  formatStatus?: 'current' | 'migration-required'
  /**
   * Projections the Host attaches to the list row. Reading them here avoids a
   * second round trip per Session; `projections()` returns the same record.
   */
  projections?: SessionProjectionsValue
}

export interface SessionListValue {
  items: SessionSummary[]
}

export interface SessionAddress {
  kind: 'session'
  sessionId: string
}

export interface SessionPageRequest {
  address: SessionAddress
  beforeSeq?: number
  throughSeq?: number
  maxMessages?: number
  turnWindow?: { minMessages: number; minTurns: number }
}

export interface SessionEventEntry {
  type: 'event'
  event: {
    type: string
    seq: number
    time: number
    data: unknown
    surfaceOp?: unknown
    sourceEventSeqs?: unknown
    ignorable?: true
  }
}

export interface SessionEventsPage {
  records: SessionEventEntry[]
  hasMore: boolean
  /** Inclusive event cursor at the page cut. */
  cursor: number
}

export interface SessionStateValue {
  cursor: number
  active: boolean
  running: boolean
  queue: unknown[] | null
  pendingInput: readonly string[]
}

export interface SessionProjectionsValue {
  kind?: 'sequenced' | 'migration-required' | null
  asOfSeq?: number
  values?: Record<string, unknown> | null
}

export interface SessionFollowSnapshot {
  type: 'snapshot'
  header: {
    version: number
    id: string
    createdAt: number
    cwd?: string
    parentSession?: string
    isSeeded: boolean
    origin?: 'subagent'
    delegationDepth?: number
    agentPreset?: string
  }
  cursor: number
  records: SessionEventEntry[]
  hasMore: boolean
  projections: { asOfSeq: number; values: Record<string, unknown> }
}

export type SessionFollowFrame = SessionFollowSnapshot | SessionEventEntry

export interface AgentLike {
  readonly id: string
  readonly session: { readonly id?: string; header?: { id?: string; cwd?: string } }
  /**
   * The agent's own Cordis scope. dsh dispatches `approval/request` and
   * `user-questions/request` with `scopeTarget(agent, agent)`, so a listener
   * registered here is the only host-side way to answer them.
   */
  readonly ctx?: {
    on(event: string, listener: (...args: unknown[]) => unknown): () => void
  }
}

export interface ResolveAgentResult {
  agent?: AgentLike
  error?: { code?: string; message?: string }
}

export interface SessionControllerService {
  list(request: { cursor?: string }, signal: AbortSignal): Promise<SessionListValue>
  create(request: { cwd?: string; workspaceId?: string; agentPreset?: string; sessionId?: string }): Promise<{ sessionId: string }>
  rename(request: { sessionId: string; title: string }): Promise<{ title: string; seq: number }>
  /** Present in current dsh; older 0.2.1 profiles may not expose it. */
  fork(request: { sessionId: string; atSeq?: number }): Promise<{ sessionId: string }>
  page(request: SessionPageRequest, signal: AbortSignal): Promise<SessionEventsPage>
  /**
   * Cold-safe history page introduced after `page`; prefer it and fall back to
   * `page` only when this Host predates it.
   */
  events?(request: SessionPageRequest, signal: AbortSignal): Promise<SessionEventsPage>
  /**
   * @since 0.2.2
   * Native running/queue state endpoint.
   */
  state(request: { sessionId: string }, signal: AbortSignal): Promise<SessionStateValue>
  projections(request: { sessionId: string }, signal: AbortSignal): Promise<SessionProjectionsValue | null>
  follow(request: {
    address: SessionAddress
    activate?: boolean
    assistantStream?: true
    maxMessages?: number
    turnWindow?: { minMessages: number; minTurns: number }
  }, signal: AbortSignal): AsyncIterable<SessionFollowFrame>
  prompt(request: {
    requestId: string
    sessionId: string
    mode: 'queue' | 'steer'
    content: Array<{ type: 'text'; text: string } | { type: 'file'; receiptId: string }>
    clientTimeZone?: string
  }, signal: AbortSignal): Promise<{ accepted: true }>
  cancel(request: { sessionId: string }): { accepted: true }
  updateQueue(request: { sessionId: string; itemId: string; action: unknown }): Promise<{ accepted: true }>
  resolveAgent(sessionId: string): Promise<ResolveAgentResult>
  /**
   * Read one durable image (user attachment) by reference. Absent on hosts
   * older than 0.2.2, so callers must feature-detect.
   */
  attachment?(request: {
    sessionId: string
    attachment: ImageAttachmentRef
  }): Promise<{ attachment: ImageAttachmentRef; data: string }>
}

/** Durable, serializable reference to one immutable image attachment. */
export interface ImageAttachmentRef {
  attachmentId: string
  mediaType: string
  bytes: number
  width: number
  height: number
  name?: string
}

export interface CredentialKey {
  readonly __credentialKey?: never
}

export interface CredentialProviderService {
  readRecord(key: unknown): Promise<{ kind: string; payload?: unknown } | undefined>
  modifyRecord(
    key: unknown,
    mutate: (current: { kind: string; payload?: unknown } | undefined) => Promise<{ kind: string; payload?: unknown } | undefined>,
  ): Promise<{ kind: string; payload?: unknown } | undefined>
  deleteRecord(key: unknown): Promise<void>
}

export interface UserQuestionsService {
  answer(agent: AgentLike, callId: unknown, answer: { answers: Array<{ id: string; selected: string[]; custom?: string }> }): boolean
}

export interface TypertGatewayService {
  hasLiveClient(): boolean
}

export interface ConnectionService {
  /** Validate a dsh browser/API credential from request headers. */
  admit(request: { headers: Record<string, string | string[] | undefined> }): { peer?: unknown; rejection?: number }
  /**
   * Add this process's launch token to an ordinary Web application URL, so a
   * phone can open an already-authenticated Web UI instead of typing a token.
   */
  authenticatedUrl?(baseUrl: string): string
}

/** The Web app's advertised root, honouring `--public-url` when set. */
export interface WebAppService {
  getAdvertisedUrl(): string
}

export interface SubprocessTerminalHandle {
  readonly pid: number
  readonly output: import('node:stream').Readable
  readonly done: Promise<{ exitCode: number | null; signal: string | null }>
  write(data: string): Promise<void>
  resize(cols: number, rows: number): Promise<void>
  terminate(): Promise<void>
}

/** The Host's PTY provider. Optional: headless profiles may not mount it. */
export interface SubprocessService {
  terminalEnvironment(signal?: AbortSignal): Promise<{
    platform: 'posix' | 'windows'
    defaultShell?: string
  }>
  resolveExecutable(
    command: string,
    env?: Readonly<Record<string, string>>,
    signal?: AbortSignal,
  ): Promise<string>
  spawnTerminal(spec: {
    argv: readonly string[]
    cwd: string
    env?: Record<string, string>
    rows: number
    cols: number
    terminalType: string
    shellActivity?: boolean
    graceMs: number
    signal?: AbortSignal
  }): Promise<SubprocessTerminalHandle>
}

export interface HostContext {
  webServer: WebServerService
  sessionController: SessionControllerService
  credentials?: CredentialProviderService
  userQuestions?: UserQuestionsService
  typertGateway?: TypertGatewayService
  subprocess?: SubprocessService
  connection?: ConnectionService
  webApp?: WebAppService
  on(event: string, listener: (...args: unknown[]) => unknown, options?: Record<string, unknown>): () => void
  effect(setup: () => (() => void) | void, label?: string): () => void
  get(name: string): unknown
  inject?(deps: string[], callback: (ctx: HostContext) => void | (() => void)): Promise<unknown> | unknown
  logger?: {
    debug(message: string, ...args: unknown[]): void
    info(message: string, ...args: unknown[]): void
    warn(message: string, ...args: unknown[]): void
    error(message: string, ...args: unknown[]): void
  }
  parallel?(name: string, ...args: unknown[]): unknown
}

/** A push of the plugin's own event bus. */
export interface PluginEvents {
  emit(event: string, data: unknown): void
  on(event: string, listener: (data: unknown) => void): () => void
}
