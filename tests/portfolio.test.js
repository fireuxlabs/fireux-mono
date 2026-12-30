// tests/portfolio.test.js
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { test } from 'node:test'
import { initializeApp, deleteApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

test('Granite Portfolio Workspace', { timeout: 60000 }, async t => {
  const { GCLOUD_PROJECT, FIRESTORE_EMULATOR_HOST, FIREBASE_AUTH_EMULATOR_HOST } = process.env
  assert.equal(GCLOUD_PROJECT, 'demo-fireux-granite')
  assert.match(FIRESTORE_EMULATOR_HOST, /^127\.0\.0\.1:\d+$/)
  assert.match(FIREBASE_AUTH_EMULATOR_HOST, /^127\.0\.0\.1:\d+$/)
  process.env.METADATA_SERVER_DETECTION = 'none'
  const server = spawn(process.execPath, ['projects/granite/granite-app/.output/server/index.mjs'], {
    env: {
      GCLOUD_PROJECT, FIRESTORE_EMULATOR_HOST, FIREBASE_AUTH_EMULATOR_HOST,
      METADATA_SERVER_DETECTION: 'none',
      NITRO_HOST: '127.0.0.1', NITRO_PORT: '28597',
      NUXT_FIREBASE_PROJECT_ID: GCLOUD_PROJECT, NUXT_FIREBASE_DATABASE_ID: 'granite',
    },
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  t.after(() => server.kill())
  const [startup] = await once(server.stdout, 'data', { signal: AbortSignal.timeout(10000) })
  assert.match(String(startup), /Listening on http:\/\/127\.0\.0\.1:28597/)

  const admin = initializeApp({ projectId: GCLOUD_PROJECT })
  const db = getFirestore(admin, 'granite')
  t.after(async () => {
    await db.terminate()
    await deleteApp(admin)
  })
  const app = db.doc('apps/granite-app')
  const portfolios = db.collection('portfolios')
  const initial = { name: 'My Portfolio', description: '' }
  const legacy = portfolios.doc()
  await legacy.create({ name: 'Historical', description: 'Retained', owner_id: 'prior' })

  const session = await fetch(`http://${FIREBASE_AUTH_EMULATOR_HOST}/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo-key`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"returnSecureToken":true}',
  })
  assert.equal(session.status, 200)
  const { localId, idToken } = await session.json()
  const member = app.collection('users').doc(localId)
  const headers = { 'Content-Type': 'application/json' }
  async function api(path, method = 'GET', status = 200, body) {
    const res = await fetch('http://127.0.0.1:28597/api/' + path, { method, headers, body: JSON.stringify(body), redirect: 'error' })
    const allowed = Array.isArray(status) ? status : [status]
    assert.ok(allowed.includes(res.status), `${method} ${path} returned ${res.status}`)
    if (res.status === 204) return
    return res.json()
  }
  const create = (status = [201, 204]) => api('portfolio', 'POST', status, { name: initial.name })
  await api('portfolio/missing', 'GET', 401)
  await create(401)
  headers.Authorization = 'Bearer ' + idToken
  await app.set({ role: 'global', ecosystem_id: 'granite', status: 'inactive' })
  await create(404)
  await app.update({ status: 'active', ecosystem_id: 'buenohost' })
  await api('workspace', 'GET', 404)
  await create(404)
  await app.update({ ecosystem_id: 'granite' })
  assert.deepEqual(await api('workspace'), {
    appId: app.id, uid: localId, canCreate: true, participating: false, myWorkspaces: [],
  })
  assert.deepEqual(await api('portfolio'), [])
  await api('portfolio', 'POST', 400, { name: ' ' })
  assert.equal((await member.get()).exists, false)
  await member.create({ profile: 'preserved' })
  const count = (await portfolios.get()).size
  const results = await Promise.all([create(), create()])
  assert.equal(results.filter(Boolean).length, 1)
  assert.equal((await portfolios.get()).size, count + 1)
  const { myWorkspaces, participating } = await api('workspace')
  assert.equal(participating, true)
  const [{ id }] = myWorkspaces
  assert.deepEqual(myWorkspaces, [{ type: 'portfolio', id }])
  assert.deepEqual((await member.get()).data(), { profile: 'preserved', myWorkspaces })
  assert.deepEqual(results.find(Boolean), { id, ...initial })
  assert.deepEqual((await portfolios.doc(id).get()).data(), initial)
  assert.deepEqual(await api('portfolio/' + id), { id, ...initial })
  const path = 'portfolio/' + id
  assert.deepEqual(await api('portfolio'), [{ id, ...initial }])
  await api(path, 'DELETE', 403)
  await api(path, 'PATCH', 400, { owner_id: 'other' })
  assert.deepEqual(await api(path, 'PATCH', 200, { name: ' Updated ' }), { id, ...initial, name: 'Updated' })
  assert.deepEqual(await api(path), { id, ...initial, name: 'Updated' })
  await api('portfolio/' + legacy.id, 'GET', 404)
  await member.update({ myWorkspaces: [{ type: 'property', id }, { type: 'portfolio', id: legacy.id }] })
  const historical = { id: legacy.id, name: 'Historical', description: 'Retained' }
  await api(path, 'GET', 404)
  await api(path, 'PATCH', 404, { description: 'Denied' })
  assert.deepEqual(await api('portfolio'), [historical])
  assert.deepEqual(await api('portfolio/' + legacy.id), historical)
  assert.equal(await create(), undefined)
  await member.update({ myWorkspaces: [{ type: 'portfolio', id: 'bad/id' }] })
  await api(path, 'GET', 409)
  await create(409)
  assert.equal((await portfolios.get()).size, count + 1)
  assert.deepEqual((await legacy.get()).data(), { name: 'Historical', description: 'Retained', owner_id: 'prior' })
})
