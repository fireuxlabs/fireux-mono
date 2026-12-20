import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { test } from 'node:test'
import { initializeApp, deleteApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

// Use the running FairTrace fixture, with separate users and a separate built Nitro process.
test('FairTrace first Agency, acquisition and account isolation', { timeout: 60000 }, async t => {
  const projectId = 'demo-fireux-fairtrace'
  process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:28892'
  process.env.METADATA_SERVER_DETECTION = 'none'
  const server = spawn(process.execPath, ['projects/fairtrace/fairtrace-app/.output/server/index.mjs'], {
    env: {
      GCLOUD_PROJECT: projectId,
      FIRESTORE_EMULATOR_HOST: process.env.FIRESTORE_EMULATOR_HOST,
      FIREBASE_AUTH_EMULATOR_HOST: '127.0.0.1:28891',
      METADATA_SERVER_DETECTION: 'none',
      NITRO_HOST: '127.0.0.1', NITRO_PORT: '28897',
    },
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  t.after(() => server.kill())
  const [startup] = await once(server.stdout, 'data', { signal: AbortSignal.timeout(10000) })
  assert.match(String(startup), /Listening on http:\/\/127\.0\.0\.1:28897/)

  async function guest() {
    const res = await fetch('http://127.0.0.1:28891/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo-fireux-fairtrace', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: '{"returnSecureToken":true}', redirect: 'error',
    })
    assert.equal(res.status, 200)
    return res.json()
  }
  async function api(token, path, expected, method = 'GET', body) {
    const res = await fetch('http://127.0.0.1:28897/api/' + path, {
      method, redirect: 'error', headers: token ? { Authorization: 'Bearer ' + token } : {},
      body: JSON.stringify(body),
    })
    assert.ok([expected].flat().includes(res.status), `${method} ${path} returned ${res.status}`)
    if (res.status === 200 || res.status === 201) return res.json()
  }

  const { localId, idToken } = await guest()
  const other = await guest()
  const admin = initializeApp({ projectId })
  const db = getFirestore(admin, 'fairtrace')
  t.after(async () => {
    await db.terminate()
    await deleteApp(admin)
  })
  const member = db.doc('apps/fairtrace-app/users/' + localId)
  const create = () => api(idToken, 'agency', [201, 204], 'POST')
  await api(null, 'agency/unassigned', 401)
  await api(null, 'agency', 401, 'POST')
  assert.deepEqual(await api(idToken, 'workspace', 200), {
    uid: localId, appId: 'fairtrace-app', participating: false, myWorkspaces: [],
  })
  await api(idToken, 'agency/unassigned', 404)
  await api(idToken, 'agency', 400, 'POST', { name: 'Unexpected' })
  assert.equal((await member.get()).exists, false)

  const created = (await Promise.all([create(), create()])).filter(Boolean)
  assert.equal(created.length, 1)
  const [{ id }] = created
  const initial = { name: 'My Agency', description: '' }
  assert.deepEqual(created[0], { id, ...initial })
  const myWorkspaces = [{ type: 'agency', id }]
  assert.deepEqual((await member.get()).get('myWorkspaces'), myWorkspaces)
  assert.deepEqual((await db.doc('agencies/' + id).get()).data(), initial)
  assert.deepEqual(await api(idToken, 'workspace', 200), {
    uid: localId, appId: 'fairtrace-app', participating: true, myWorkspaces,
  })
  await api(idToken, 'agency', [404, 405])
  assert.deepEqual(await api(idToken, 'agency/' + id, 200), created[0])
  await api(other.idToken, 'agency/' + id, 404)

  const agency = db.doc('agencies/' + id)
  await agency.update({ identity: 'unowned', extra: 'private' })
  assert.deepEqual(await api(idToken, 'agency/' + id, 200), created[0])
  await agency.update({ name: '  ' })
  await api(idToken, 'agency/' + id, 404)
  await agency.update({ name: initial.name, description: false })
  await api(idToken, 'agency/' + id, 404)
  await agency.set(initial)

  await member.update({ myWorkspaces: [{ type: 'project', id }] })
  await api(idToken, 'agency/' + id, 404)
  await api(idToken, 'agency', 204, 'POST')
  await member.update({ myWorkspaces: [{ type: 'agency', id: 'bad/id' }] })
  await api(idToken, 'agency/' + id, 409)
  await api(idToken, 'agency', 409, 'POST')
})
