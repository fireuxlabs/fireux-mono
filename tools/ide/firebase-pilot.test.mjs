// tools/ide/firebase-pilot.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {
  isFirebasePilotPublicReadTarget,
  isFirebasePilotReadTarget,
  isFirebasePilotWriteTarget,
  requireFirebaseTarget,
} from '../../packages/core/fireux-core/server/utils/firebase-access.ts'

test('the named Firebase pilot has separate read, write and public permissions', t => {
  const projectId = 'example-app'
  const databaseId = 'digital-menu'
  const pilot = { projectId, databaseId, writes: false, publicReads: false }
  const firebase = { projectId, databaseId, liveReads: true, pilot }
  const firebaseClient = { projectId, databaseId }
  const previousConfig = Object.getOwnPropertyDescriptor(globalThis, 'useRuntimeConfig')
  globalThis.useRuntimeConfig = () => ({ firebase, public: { firebaseClient } })
  t.after(() => {
    if (previousConfig) Object.defineProperty(globalThis, 'useRuntimeConfig', previousConfig)
    else delete globalThis.useRuntimeConfig
  })

  const event = {}
  assert.deepEqual(requireFirebaseTarget(event), { projectId, databaseId })
  assert.equal(isFirebasePilotReadTarget(event), true)
  assert.equal(isFirebasePilotWriteTarget(event), false)
  assert.equal(isFirebasePilotPublicReadTarget(event), false)

  pilot.publicReads = true
  assert.equal(isFirebasePilotWriteTarget(event), false)
  assert.equal(isFirebasePilotPublicReadTarget(event), true)

  pilot.writes = true
  pilot.publicReads = false
  assert.equal(isFirebasePilotWriteTarget(event), true)
  assert.equal(isFirebasePilotPublicReadTarget(event), false)

  firebaseClient.databaseId = 'other-database'
  assert.equal(isFirebasePilotWriteTarget(event), false)
  assert.throws(() => requireFirebaseTarget(event), { statusCode: 503 })
  firebaseClient.databaseId = databaseId
  firebaseClient.projectId = 'other-project'
  assert.equal(isFirebasePilotReadTarget(event), false)
  firebaseClient.projectId = projectId

  firebase.liveReads = false
  assert.equal(isFirebasePilotWriteTarget(event), false)
  firebase.liveReads = true

  const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST
  process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8080'
  try {
    assert.equal(isFirebasePilotReadTarget(event), false)
    assert.equal(isFirebasePilotPublicReadTarget(event), false)
  } finally {
    if (emulatorHost === undefined) delete process.env.FIRESTORE_EMULATOR_HOST
    else process.env.FIRESTORE_EMULATOR_HOST = emulatorHost
  }

  firebase.databaseId = pilot.databaseId = firebaseClient.databaseId = '(default)'
  assert.equal(isFirebasePilotReadTarget(event), false)
  assert.equal(isFirebasePilotWriteTarget(event), false)

  firebase.databaseId = firebaseClient.databaseId = 'misebox'
  pilot.databaseId = databaseId
  assert.equal(isFirebasePilotReadTarget(event), false)
  assert.equal(isFirebasePilotWriteTarget(event), false)
  assert.throws(() => requireFirebaseTarget(event), { statusCode: 503 })
})
