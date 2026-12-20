import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { test } from 'node:test'
import { initializeApp, deleteApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

// Explicit opt-in only. This creates two anonymous identities and one real test Workspace.
test('FairTrace first Agency, acquisition and account isolation', {
  skip: process.env.FAIRTRACE_LIVE_TEST !== 'fairtrace-ecosystem',
  timeout: 60000,
}, async t => {
  const { firebaseClient } = await import('../projects/fairtrace/fairtrace-app/firebase.config.ts')
  const { projectId, databaseId, apiKey } = firebaseClient
  assert.equal(projectId, 'fairtrace-ecosystem')
  assert.equal(databaseId, 'fairtrace')
  const server = spawn(process.execPath, ['projects/fairtrace/fairtrace-app/.output/server/index.mjs'], {
    env: {
      HOME: process.env.HOME,
      GOOGLE_APPLICATION_CREDENTIALS: process.env.GOOGLE_APPLICATION_CREDENTIALS,
      GOOGLE_CLOUD_QUOTA_PROJECT: projectId,
      METADATA_SERVER_DETECTION: 'none',
      NITRO_HOST: '127.0.0.1', NITRO_PORT: '28897',
    },
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  t.after(() => server.kill())
  const [startup] = await once(server.stdout, 'data', { signal: AbortSignal.timeout(10000) })
  assert.match(String(startup), /Listening on http:\/\/127\.0\.0\.1:28897/)
  const account = await fetch('http://127.0.0.1:28897/account', { redirect: 'error' })
  assert.equal(account.status, 200)
  const html = await account.text()
  assert.ok(html.includes(projectId) && html.includes('fairtrace-app') && html.includes(apiKey))

  async function guest() {
    const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${apiKey}`, {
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
  const db = getFirestore(admin, databaseId)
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

  // Repeat creation must keep the first reference. Only Nitro writes hosted data.
  await api(idToken, 'agency', 204, 'POST')
  assert.deepEqual((await member.get()).get('myWorkspaces'), myWorkspaces)
  const direct = await fetch(
    `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${databaseId}/documents/agencies/${id}`,
    { headers: { Authorization: 'Bearer ' + idToken }, redirect: 'error' },
  )
  assert.equal(direct.status, 403)
})
