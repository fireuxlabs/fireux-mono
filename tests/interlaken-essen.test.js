// tests/interlaken-essen.test.js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { registerHooks } from 'node:module'
import { createApp, createRouter, toPlainHandler } from 'h3'
import { initializeApp, deleteApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, GoogleAuthProvider, signInAnonymously, signInWithCredential } from 'firebase/auth'
import { deleteApp as deleteAdmin } from 'firebase-admin/app'

test('Interlaken Essen handlers enforce the registered account and exact App membership', async t => {
  const projectId = 'demo-fireux-essen'
  const appId = 'interlaken-essen'
  assert.equal(process.env.GCLOUD_PROJECT, projectId)
  assert.equal(process.env.FIRESTORE_EMULATOR_HOST, '127.0.0.1:28192')
  assert.equal(process.env.FIREBASE_AUTH_EMULATOR_HOST, '127.0.0.1:28191')
  process.env.METADATA_SERVER_DETECTION = 'none'
  const hooks = registerHooks({
    resolve(name, ctx, next) {
      return next(ctx.parentURL?.endsWith('.ts') && name.startsWith('.') && !name.endsWith('.ts')
        ? name + '.ts' : name, ctx)
    },
  })
  t.after(() => hooks.deregister())
  const config = {
    public: { fireux: { appId } }, fireux: { ecosystemId: 'misebox' },
    firebase: { projectId, databaseId: 'essen-' + randomUUID().slice(0, 8) },
  }
  const { getFirebaseAdminApp, useFirestoreServer } = await import('../packages/core/fireux-core/server/utils/firebase.ts')
  const { requireFirebaseUser } = await import('../packages/core/fireux-core/server/utils/firebase-auth.ts')
  Object.assign(globalThis, { requireFirebaseUser, useFirestoreServer, useRuntimeConfig: () => config })
  const db = useFirestoreServer({})
  const client = initializeApp({ projectId, apiKey: 'demo-key' })
  const auth = getAuth(client)
  connectAuthEmulator(auth, 'http://127.0.0.1:28191', { disableWarnings: true })
  t.after(async () => {
    await deleteApp(client)
    await db.terminate()
    await deleteAdmin(getFirebaseAdminApp({}))
    for (const key of ['useRuntimeConfig', 'requireFirebaseUser', 'useFirestoreServer']) delete globalThis[key]
  })
  // Register only in this in-process router. The compiled preview still has no account routes.
  const router = createRouter()
  router.get('/account', (await import('../projects/misebox/interlaken-essen/server/api/marketplace/account.get.ts')).default)
  router.patch('/account', (await import('../projects/misebox/interlaken-essen/server/api/marketplace/account.patch.ts')).default)
  router.post('/profile', (await import('../projects/misebox/interlaken-essen/server/api/marketplace/profile.post.ts')).default)
  const handle = toPlainHandler(createApp().use(router))
  async function request(method, status, body) {
    const headers = { 'content-type': 'application/json' }
    if (auth.currentUser) headers.authorization = 'Bearer ' + await auth.currentUser.getIdToken()
    const path = method === 'POST' ? '/profile' : '/account'
    const res = await handle({ path, method, headers, body: JSON.stringify(body) })
    assert.equal(res.status, status, method + ' ' + path + ' expected ' + status + ', got ' + res.status)
    if (res.status === 200) return JSON.parse(res.body)
  }
  const app = db.doc('apps/' + appId)
  const address = { delivery_address: 'Fictional address' }
  await request('GET', 401)
  await signInAnonymously(auth)
  await request('PATCH', 401, address)
  const register = async () => {
    const sub = randomUUID()
    const credential = GoogleAuthProvider.credential(JSON.stringify({ sub, email: sub + '@example.test', email_verified: true }))
    return (await signInWithCredential(auth, credential)).user.uid
  }
  const uid = await register()
  const member = app.collection('users').doc(uid)
  const profile = db.doc('users/' + uid + '/profiles/marketplace')
  const state = profile.collection('app-state').doc(appId)
  await request('GET', 404)
  await app.create({ status: 'active', role: 'tenant', ecosystem_id: 'other' })
  await request('PATCH', 404, address)
  await app.update({ ecosystem_id: 'misebox' })
  await request('GET', 403)
  await member.create({ role: 'unrecognised' })
  await request('PATCH', 403, address)
  assert.equal((await state.get()).exists, false)
  await member.update({ role: 'user' })
  await request('PATCH', 400, { ...address, uid: 'other' })
  await request('PATCH', 200, address)
  const input = { locality_id: 'interlaken', offers_enabled: true, public_name: 'Local', introduction: 'Local produce' }
  await request('POST', 200, input)
  const saved = await request('GET', 200)
  assert.deepEqual(saved.settings, address)
  assert.equal(saved.profile.public_name, 'Local')
  assert.equal((await state.get()).get('created.by'), uid)
  assert.equal((await state.get()).get('created.app_id'), appId)
  await request('POST', 200, { ...input, offers_enabled: false })
  assert.equal((await state.get()).get('public_name'), undefined)
  await member.delete()
  await request('POST', 409, input)
  await request('GET', 403)
  await request('PATCH', 403, { delivery_address: '' })
  const other = await register()
  await app.collection('users').doc(other).create({ role: 'admin' })
  assert.equal((await request('GET', 200)).settings.delivery_address, '')
  assert.equal((await state.get()).get('delivery_address'), address.delivery_address)
})
