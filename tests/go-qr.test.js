// tests/go-qr.test.js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { createApp, toPlainHandler } from 'h3'

test('Go QR validates addresses before storage and only reads published Go QR documents', async t => {
  const hooks = registerHooks({
    resolve(name, ctx, next) {
      return next(ctx.parentURL?.endsWith('.ts') && name.startsWith('.') && !name.endsWith('.ts')
        ? name + '.ts' : name, ctx)
    },
  })
  t.after(() => hooks.deregister())
  const { isFirestoreDocumentId } = await import('../packages/core/fireux-core/server/utils/firestore-document-id.ts')
  const stored = { slug: 'baeren', status: 'draft', storage_owner: 'go-qr' }
  const reads = []
  const event = {}
  Object.assign(globalThis, {
    isFirestoreDocumentId,
    getFirebaseAdminApp: () => ({ options: {} }),
    useFirestoreServer: request => ({
      collection(name) {
        assert.equal(request, event)
        assert.equal(name, 'docs')
        return {
          doc: id => ({
            get() {
              reads.push(id)
              return { id, exists: true, get: key => stored[key], data: () => stored }
            },
          }),
        }
      },
    }),
  })
  t.after(() => {
    delete globalThis.isFirestoreDocumentId
    delete globalThis.getFirebaseAdminApp
    delete globalThis.useFirestoreServer
  })
  const { readGoQrDocRecord } = await import('../projects/fireux/go-qr/server/utils/goQrDocs.ts')
  for (const input of ['auth', 'API', '  ', 'tools', 'x'.repeat(1501)]) {
    assert.equal(await readGoQrDocRecord(event, input), null)
  }
  const { readToolConfig } = await import('../projects/fireux/go-qr/server/utils/tools/config-store.ts')
  await assert.rejects(readToolConfig(event, 'text', 'other/doc'), { statusCode: 400 })
  assert.deepEqual(reads, [])
  assert.equal(await readGoQrDocRecord(event, 'Bären'), null)
  stored.status = 'published'
  stored.storage_owner = 'other'
  assert.equal(await readGoQrDocRecord(event, 'Bären'), null)
  stored.storage_owner = 'go-qr'
  assert.equal((await readGoQrDocRecord(event, 'Bären')).id, 'baeren')
  assert.deepEqual(reads, ['baeren', 'baeren', 'baeren'])
  const { default: upload } = await import('../projects/fireux/go-qr/server/api/tools/doc/create.post.ts')
  const handler = toPlainHandler(createApp({ onError(error) { throw error } }).use(upload))
  await assert.rejects(handler({ path: '/', method: 'POST', headers: {} }), { statusCode: 503 })
})
