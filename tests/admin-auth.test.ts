import assert from 'node:assert/strict'
import test from 'node:test'
import { adminAuthorized } from '../src/admin.js'
import type { HostContext } from '../src/host.js'
import type { RouteContext } from '../src/http.js'

const rejectingConnection = {
  admit: () => ({ rejection: 401 }),
}

function context(connection: unknown): HostContext {
  return {
    get: (name: string) => name === 'connection' ? connection : undefined,
  } as unknown as HostContext
}

function request(clientAddress: string): Pick<RouteContext, 'req' | 'clientAddress'> {
  return {
    req: { headers: {} },
    clientAddress,
  } as unknown as Pick<RouteContext, 'req' | 'clientAddress'>
}

test('a rejecting connection service refuses loopback by default', () => {
  assert.equal(adminAuthorized(
    { config: { adminAllowLoopback: false }, ctx: context(rejectingConnection) },
    request('127.0.0.1'),
  ), false)
})

test('adminAllowLoopback is the explicit local-script escape hatch', () => {
  assert.equal(adminAuthorized(
    { config: { adminAllowLoopback: true }, ctx: context(rejectingConnection) },
    request('::1'),
  ), true)
})

test('a present connection service gates loopback even without admit', () => {
  assert.equal(adminAuthorized(
    { config: { adminAllowLoopback: false }, ctx: context({}) },
    request('127.0.0.1'),
  ), false)
})

test('a headless Host without connection keeps the loopback fallback', () => {
  assert.equal(adminAuthorized(
    { config: { adminAllowLoopback: false }, ctx: context(undefined) },
    request('127.0.0.1'),
  ), true)
  assert.equal(adminAuthorized(
    { config: { adminAllowLoopback: false }, ctx: context(undefined) },
    request('192.0.2.10'),
  ), false)
})
