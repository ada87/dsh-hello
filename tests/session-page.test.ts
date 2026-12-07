import assert from 'node:assert/strict'
import test from 'node:test'
import type { SessionControllerService, SessionEventsPage, SessionPageRequest } from '../src/host.js'
import { readSessionPage } from '../src/sessions.js'

const request: SessionPageRequest = {
  address: { kind: 'session', sessionId: 'session-test' },
}
const emptyPage: SessionEventsPage = { records: [], hasMore: false, cursor: 0 }
const signal = new AbortController().signal

test('events is preferred over the deprecated page', async () => {
  let used = ''
  const controller = {
    events: async () => { used = 'events'; return emptyPage },
    page: async () => { used = 'page'; return emptyPage },
  } as unknown as SessionControllerService
  assert.equal(await readSessionPage(controller, request, signal), emptyPage)
  assert.equal(used, 'events')
})

test('page is the fallback when events is absent', async () => {
  let used = ''
  const controller = {
    page: async () => { used = 'page'; return emptyPage },
  } as unknown as SessionControllerService
  assert.equal(await readSessionPage(controller, request, signal), emptyPage)
  assert.equal(used, 'page')
})
