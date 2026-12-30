// tests/property.test.js
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { test } from 'node:test'
import { initializeApp, deleteApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

test('BuenoHost Property Workspace', { timeout: 60000 }, async t => {
  const { GCLOUD_PROJECT, FIRESTORE_EMULATOR_HOST, FIREBASE_AUTH_EMULATOR_HOST } = process.env
  assert.equal(GCLOUD_PROJECT, 'demo-fireux-buenohost')
  assert.match(FIRESTORE_EMULATOR_HOST, /^127\.0\.0\.1:\d+$/)
  assert.match(FIREBASE_AUTH_EMULATOR_HOST, /^127\.0\.0\.1:\d+$/)
  process.env.METADATA_SERVER_DETECTION = 'none'
  const server = spawn(process.execPath, ['projects/buenohost/buenohost-app/.output/server/index.mjs'], {
    env: {
      GCLOUD_PROJECT, FIRESTORE_EMULATOR_HOST, FIREBASE_AUTH_EMULATOR_HOST,
      METADATA_SERVER_DETECTION: 'none',
      NITRO_HOST: '127.0.0.1', NITRO_PORT: '28497',
      NUXT_FIREBASE_PROJECT_ID: GCLOUD_PROJECT, NUXT_FIREBASE_DATABASE_ID: 'buenohost',
    },
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  t.after(() => server.kill())
  const [startup] = await once(server.stdout, 'data', { signal: AbortSignal.timeout(10000) })
  assert.match(String(startup), /Listening on http:\/\/127\.0\.0\.1:28497/)

  const admin = initializeApp({ projectId: GCLOUD_PROJECT })
  const db = getFirestore(admin, 'buenohost')
  t.after(async () => {
    await db.terminate()
    await deleteApp(admin)
  })
  const app = db.doc('apps/buenohost-app')
  const properties = db.collection('properties')
  const initial = { name: 'My Property', description: '' }
  const legacy = properties.doc()
  await legacy.create({ name: 'Historical', description: 'Retained', owner_id: 'prior' })

  const session = await fetch(`http://${FIREBASE_AUTH_EMULATOR_HOST}/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo-key`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"returnSecureToken":true}',
  })
  assert.equal(session.status, 200)
  const { localId, idToken } = await session.json()
  const member = app.collection('users').doc(localId)
  const headers = { 'Content-Type': 'application/json' }
  async function api(path, method = 'GET', status = 200, body) {
    const res = await fetch('http://127.0.0.1:28497/api/' + path, { method, headers, body: JSON.stringify(body), redirect: 'error' })
    const allowed = Array.isArray(status) ? status : [status]
    assert.ok(allowed.includes(res.status), `${method} ${path} returned ${res.status}`)
    if (res.status === 204) return
    return res.json()
  }
  const create = (status = [201, 204]) => api('property', 'POST', status, { name: initial.name })
  await api('property/missing', 'GET', 401)
  await create(401)
  headers.Authorization = 'Bearer ' + idToken
  await app.set({ role: 'global', ecosystem_id: 'buenohost', status: 'inactive' })
  await create(404)
  await app.update({ status: 'active' })
  assert.deepEqual(await api('workspace'), {
    appId: app.id, uid: localId, canCreate: true, participating: false, myWorkspaces: [],
  })
  assert.deepEqual(await api('property'), [])
  await api('property', 'POST', 400, { name: ' ' })
  assert.equal((await member.get()).exists, false)

  const count = (await properties.get()).size
  const results = await Promise.all([create(), create()])
  assert.equal(results.filter(Boolean).length, 1)
  assert.equal((await properties.get()).size, count + 1)
  const { myWorkspaces, participating } = await api('workspace')
  assert.equal(participating, true)
  const [{ id }] = myWorkspaces
  assert.deepEqual(myWorkspaces, [{ type: 'property', id }])
  assert.deepEqual((await member.get()).data(), { myWorkspaces })
  assert.deepEqual(results.find(Boolean), { id, ...initial })
  assert.deepEqual((await properties.doc(id).get()).data(), initial)
  assert.deepEqual(await api('property/' + id), { id, ...initial })
  const path = 'property/' + id
  assert.deepEqual(await api('property'), [{ id, ...initial }])
  await api(path, 'DELETE', 403)
  await api(path, 'PATCH', 400, { owner_id: 'other' })
  assert.deepEqual(await api(path, 'PATCH', 200, { name: ' Updated ' }), { id, ...initial, name: 'Updated' })
  assert.deepEqual(await api(path), { id, ...initial, name: 'Updated' })
  await api('property/' + legacy.id, 'GET', 404)
  await member.update({ myWorkspaces: [{ type: 'project', id }, { type: 'property', id: legacy.id }] })
  const historical = { id: legacy.id, name: 'Historical', description: 'Retained' }
  await api(path, 'GET', 404)
  await api(path, 'PATCH', 404, { description: 'Denied' })
  assert.deepEqual(await api('property'), [historical])
  assert.deepEqual(await api('property/' + legacy.id), historical)
  assert.equal(await create(), undefined)
  await member.update({ myWorkspaces: [{ type: 'property', id: 'bad/id' }] })
  await api(path, 'GET', 409)
  await create(409)
  assert.equal((await properties.get()).size, count + 1)
  assert.deepEqual((await legacy.get()).data(), { name: 'Historical', description: 'Retained', owner_id: 'prior' })
})
