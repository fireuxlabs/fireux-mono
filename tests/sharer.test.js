// tests/sharer.test.js
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import { deleteApp, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

const sharer = createRequire(new URL('../packages/ecosystem/fireux-sharer/package.json', import.meta.url))
const { urlQr } = await import(sharer.resolve('fireux-go-qr/runtime/utils/url-qr'))

test('Go QR renders a local code for the selected public link', () => {
  const image = urlQr('https://example.test/profile')
  assert.match(image, /^data:image\/svg\+xml;charset=utf-8,/)
  assert.match(decodeURIComponent(image), /<svg\b/)
  assert.notEqual(image, urlQr('mailto:demo@example.test'))
})

test('only the running App’s public links reach its anonymous page', { timeout: 45000 }, async t => {
  const { GCLOUD_PROJECT, FIRESTORE_EMULATOR_HOST } = process.env
  assert.equal(GCLOUD_PROJECT, 'demo-fireux-sharer')
  assert.equal(FIRESTORE_EMULATOR_HOST, '127.0.0.1:28192')
  process.env.METADATA_SERVER_DETECTION = 'none'
  const admin = initializeApp({ projectId: GCLOUD_PROJECT })
  const db = getFirestore(admin, 'sharer')
  t.after(async () => {
    await db.terminate()
    await deleteApp(admin)
  })

  const web = { id: 'website', label: 'Site', url: 'https://example.test/visit' }
  const email = { id: 'email', label: 'Email', url: 'demo@example.test' }
  const other = { id: 'social', label: 'Other App', url: 'https://example.test/other' }
  const invalid = [
    { ...web, url: 'javascript:void(0)' },
    { ...web, url: 'https://user:password@example.test' },
    { ...email, url: 'demo@example.test?bcc=other@example.test' },
  ]
  const profile = db.doc('share_profiles/kjordi')
  const app = db.doc('apps/kjordi')
  const active = { status: 'active', ecosystem_id: 'sharer' }
  await app.set({ ...active, role: 'tenant' })
  await db.doc('apps/sharer-app').set({ ...active, role: 'global' })
  await db.doc('share_profiles/sharer-app').set({ app_id: 'sharer-app', links: [other] })
  await profile.set({
    app_id: 'kjordi',
    links: [{ ...web, internal: 'private-note' }, ...invalid, email],
    created: { by: 'private-uid' },
  })

  for (const [name, port, path] of [['kjordi', '28193', '/'], ['sharer-app', '28197', '/shared']]) {
    const server = spawn(process.execPath, ['projects/sharer/' + name + '/.output/server/index.mjs'], {
      env: {
        GCLOUD_PROJECT, FIRESTORE_EMULATOR_HOST, METADATA_SERVER_DETECTION: 'none',
        NITRO_HOST: '127.0.0.1', NITRO_PORT: port,
        NUXT_FIREBASE_PROJECT_ID: GCLOUD_PROJECT,
      },
      stdio: ['ignore', 'pipe', 'inherit'],
    })
    const get = (url, method = 'GET') => fetch('http://127.0.0.1:' + port + url, { method, redirect: 'error' })
    try {
      const [ready] = await once(server.stdout, 'data', { signal: AbortSignal.timeout(10000) })
      assert.match(String(ready), /Listening/)
      const api = '/api/share-profile'
      const response = await get(api + '?appId=' + (name === 'kjordi' ? 'sharer-app' : 'kjordi'))
      assert.equal(response.status, 200)
      assert.match(response.headers.get('cache-control'), /no-store/)
      assert.deepEqual(await response.json(), name === 'kjordi' ? [web, email] : [other])
      const page = await get(path)
      assert.equal(page.status, 200)
      assert.match(page.headers.get('cache-control'), /no-store/)
      const html = await page.text()
      assert.doesNotMatch(html, /private-note|private-uid|javascript:void|bcc=other|user:password/)
      assert.ok(html.includes('href="' + (name === 'kjordi' ? web : other).url + '"'))
      assert.ok(!html.includes(name === 'kjordi' ? other.url : web.url))
      assert.equal((await get('/api/internal/share-profile', 'POST')).status, 404)
      assert.equal((await get(api, 'POST')).status, 404)
      if (name === 'sharer-app') {
        assert.match(await (await get('/')).text(), /http:\/\/127.0.0.1:3034/)
        continue
      }
      assert.ok(html.includes('mailto:' + email.url))
      assert.match(html, /Show Site QR code/)
      await profile.update({ app_id: 'sharer-app' })
      assert.equal((await get(api)).status, 404)
      await profile.set({ app_id: 'kjordi', links: [] })
      assert.match(await (await get('/')).text(), /No links have been shared yet/)
      await app.update({ status: 'inactive' })
      assert.equal((await get(api)).status, 404)
      await app.update({ status: 'active', ecosystem_id: 'another' })
      assert.equal((await get(api)).status, 404)
    } finally {
      if (server.exitCode === null) {
        server.kill()
        await once(server, 'exit')
      }
    }
  }
})
