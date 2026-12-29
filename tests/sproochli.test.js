// tests/sproochli.test.js
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { test } from 'node:test'

test('Sproochli checks the service identity and the entire Menu source binding', async t => {
  const require = createRequire(new URL('../projects/fireux/sproochli/package.json', import.meta.url))
  const { OAuth2Client } = require('google-auth-library')
  const audience = 'https://fictional.example.test/api/tools/menu'
  const email = 'translator@demo-operator.iam.gserviceaccount.com'
  const claims = { iss: 'https://accounts.google.com', sub: '123', email_verified: true, email }
  let response = claims
  const verify = t.mock.method(OAuth2Client.prototype, 'verifyIdToken', async options => {
    if (!response) throw new Error('Invalid ticket')
    return { getPayload: () => response }
  })
  const { assertSproochliMenuProviderAccess: access } = await import('../projects/fireux/sproochli/server/utils/sproochliMenuProviderAuth.ts')
  const original = process.env
  process.env = { NODE_ENV: 'production' }
  t.after(() => { process.env = original })
  const host = { firebaseProjectId: 'demo-operator', databaseId: 'sproochli', appId: 'test-app' }
  const req = { headers: { host: 'localhost' }, socket: { remoteAddress: '192.0.2.1' } }
  const event = { node: { req } }
  await assert.rejects(access(event, host), { statusCode: 503 })
  process.env.SPROOCHLI_MENU_PROVIDER_SOURCE_SCOPES = JSON.stringify([{
    service_account_email: email, firebase_project_id: host.firebaseProjectId,
    database_id: host.databaseId, app_ids: [host.appId],
  }])
  process.env.SPROOCHLI_MENU_PROVIDER_OIDC_AUDIENCE = audience
  await assert.rejects(access(event, host), { statusCode: 401 })
  assert.equal(verify.mock.calls.length, 0)
  req.headers.authorization = 'Bearer fictional'
  assert.deepEqual(await access(event, host), { kind: 'service-account', serviceAccountEmail: email })
  assert.deepEqual(verify.mock.calls[0].arguments[0], { idToken: 'fictional', audience, maxExpiry: 3600 })
  for (const key of Object.keys(host)) {
    await assert.rejects(access(event, { ...host, [key]: 'other' }), { statusCode: 403 })
  }
  response = { ...claims, email: 'different@demo-operator.iam.gserviceaccount.com' }
  await assert.rejects(access(event, host), { statusCode: 403 })
  for (const invalid of [null, { sub: '' }, { iss: 'unknown' }, { email_verified: false }, { email: 'guest@example.test' }]) {
    response = invalid && { ...claims, ...invalid }
    await assert.rejects(access(event, host), { statusCode: 401 })
  }
  process.env.NODE_ENV = 'development'
  delete req.headers.authorization
  await assert.rejects(access(event, host), { statusCode: 401 })
  req.socket.remoteAddress = '127.0.0.1'
  assert.equal((await access(event, host)).kind, 'local-development')
  process.env.NODE_ENV = 'production'
  await assert.rejects(access(event, host), { statusCode: 401 })
})
