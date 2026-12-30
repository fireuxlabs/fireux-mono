// tests/project.test.js
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { test } from 'node:test'
import { initializeApp, deleteApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

test('Project Workspace authority', { timeout: 60000 }, async t => {
  const { GCLOUD_PROJECT, FIRESTORE_EMULATOR_HOST, FIREBASE_AUTH_EMULATOR_HOST } = process.env
  assert.equal(GCLOUD_PROJECT, 'demo-fireux-misebox')
  assert.equal(FIRESTORE_EMULATOR_HOST, '127.0.0.1:28192')
  assert.equal(FIREBASE_AUTH_EMULATOR_HOST, '127.0.0.1:28191')
  process.env.METADATA_SERVER_DETECTION = 'none'
  const server = spawn(process.execPath, ['projects/fireux/fireux-app/.output/server/index.mjs'], {
    env: {
      GCLOUD_PROJECT, FIRESTORE_EMULATOR_HOST, FIREBASE_AUTH_EMULATOR_HOST,
      METADATA_SERVER_DETECTION: 'none',
      NITRO_HOST: '127.0.0.1', NITRO_PORT: '28197',
      NUXT_FIREBASE_PROJECT_ID: GCLOUD_PROJECT, NUXT_FIREBASE_DATABASE_ID: 'fireux',
    },
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  t.after(() => server.kill())
  const [startup] = await once(server.stdout, 'data', { signal: AbortSignal.timeout(10000) })
  assert.match(String(startup), /Listening on http:\/\/127\.0\.0\.1:28197/)

  const admin = initializeApp({ projectId: GCLOUD_PROJECT })
  const db = getFirestore(admin, 'fireux')
  t.after(async () => {
    await db.terminate()
    await deleteApp(admin)
  })
  const app = db.doc('apps/fireux-app')
  await app.set({ role: 'global', ecosystem_id: 'fireux', status: 'active' })

  async function guest() {
    const res = await fetch('http://' + FIREBASE_AUTH_EMULATOR_HOST + '/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo-key', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"returnSecureToken":true}',
    })
    assert.equal(res.status, 200)
    return res.json()
  }
  let token
  async function api(path, method = 'GET', status = 200, body) {
    const headers = { 'Content-Type': 'application/json' }
    if (token) headers.Authorization = 'Bearer ' + token
    const res = await fetch('http://127.0.0.1:28197/api/' + path, {
      method, headers, body: JSON.stringify(body), redirect: 'error',
    })
    const allowed = Array.isArray(status) ? status : [status]
    assert.ok(allowed.includes(res.status), `${method} ${path} returned ${res.status}`)
    if (res.status === 204) return
    return res.json()
  }

  await api('project', 'GET', 401)
  const first = await guest()
  token = first.idToken
  const member = app.collection('users').doc(first.localId)
  const create = () => api('project', 'POST', [201, 204], { name: 'My Project' })
  assert.deepEqual(await api('workspace'), {
    appId: app.id, uid: first.localId, canCreate: true, participating: false, myWorkspaces: [],
  })
  await api('project?intent=additional', 'POST', 403, { name: 'Denied' })
  await api('project', 'POST', 400, {})
  assert.equal((await member.get()).exists, false)
  const results = await Promise.all([create(), create()])
  assert.equal(results.filter(Boolean).length, 1)
  const workspace = await api('workspace')
  assert.equal(workspace.participating, true)
  const [ref] = workspace.myWorkspaces
  assert.deepEqual(workspace.myWorkspaces, [{ type: 'project', id: ref.id }])
  assert.equal(await create(), undefined)
  await member.update({ internal: true })
  const path = 'project/' + ref.id
  const project = await api(path)
  assert.deepEqual(project, { id: ref.id, name: 'My Project', description: '' })
  assert.deepEqual((await db.doc('projects/' + ref.id).get()).data(), {
    name: 'My Project', description: '',
  })
  assert.deepEqual(await api('project'), [project])
  await api('project?intent=additional', 'POST', 400, { name: 'Second', owner_id: 'other' })
  const second = await api('project?intent=additional', 'POST', 201, { name: 'Second' })
  assert.deepEqual((await db.doc('projects/' + second.id).get()).data(), { name: 'Second', description: '' })
  const refs = [ref, { type: 'project', id: second.id }]
  assert.deepEqual((await member.get()).data(), { internal: true, myWorkspaces: refs })
  assert.deepEqual(await api('project'), [project, second])
  assert.deepEqual(await api('project/' + second.id), second)
  const extra = 'project/' + second.id
  await api(extra, 'DELETE', 403)
  await api(extra, 'PATCH', 400, { owner_id: 'other' })
  assert.deepEqual(await api(extra, 'PATCH', 200, { name: '  Updated  ' }), { ...second, name: 'Updated' })
  assert.deepEqual(await api(extra), { ...second, name: 'Updated' })

  for (const myWorkspaces of [[], [{ type: 'kitchen', id: ref.id }], [{ type: 'project', id: 'missing' }]]) {
    await member.update({ myWorkspaces })
    assert.deepEqual(await api('project'), [])
    await api(path, 'GET', 404)
    await api(extra, 'PATCH', 404, { name: 'Denied' })
  }
  await member.update({ myWorkspaces: [ref, { type: 'project', id: 'bad/id' }] })
  await api('project', 'GET', 409)
  await api('project?intent=additional', 'POST', 409, { name: 'Denied' })
  await member.update({ myWorkspaces: refs })
  await app.update({ status: 'inactive' })
  await api(path, 'GET', 404)
  await api('project?intent=additional', 'POST', 404, { name: 'Denied' })
  await app.update({ status: 'active' })
  assert.equal((await db.collection('projects').get()).size, 2)

  const evidence = { owner_id: first.localId, creator_id: 'historic' }
  await db.doc('projects/' + ref.id).update(evidence)
  const other = await guest()
  token = other.idToken
  await api(path, 'GET', 404)
  await app.collection('users').doc(other.localId).create({ myWorkspaces: [ref] })
  assert.deepEqual(await api('project'), [project])
  assert.deepEqual(await api(path), project)
  await app.collection('users').doc(other.localId).update({ myWorkspaces: [] })
  await api(path, 'GET', 404)
  assert.deepEqual((await db.doc('projects/' + ref.id).get()).data(), {
    name: project.name, description: project.description, ...evidence,
  })
  const named = await api('project?intent=additional', 'POST', 201, { name: 'First named' })
  assert.deepEqual((await api('workspace')).myWorkspaces, [{ type: 'project', id: named.id }])
  token = first.idToken
  assert.deepEqual(await api(path), project)
})
