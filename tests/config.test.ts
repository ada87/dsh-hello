import assert from 'node:assert/strict'
import test from 'node:test'
import { normalizeConfig } from '../src/config.js'

test('pairingCode is normalized and must be 4-32 letters/digits', () => {
  assert.equal(normalizeConfig({ pairingCode: 'ab-12 cd' }).pairingCode, 'AB12CD')
  assert.throws(() => normalizeConfig({ pairingCode: '12' }), /pairingCode/)
  assert.throws(() => normalizeConfig({ pairingCode: 'ab!' }), /pairingCode/)
})

test('admin loopback access is off by default', () => {
  assert.equal(normalizeConfig().adminAllowLoopback, false)
  assert.equal(normalizeConfig({ adminAllowLoopback: true }).adminAllowLoopback, true)
})

test('pairing config errors name the real fields', () => {
  assert.throws(() => normalizeConfig({ pairingTtlMs: 10 }), /pairingTtlMs/)
  assert.throws(() => normalizeConfig({ pairingCodeLength: 2 }), /pairingCodeLength/)
})
