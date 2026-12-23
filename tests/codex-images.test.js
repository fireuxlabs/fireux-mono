// tests/codex-images.test.js
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { registerHooks } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

test('Development image extraction isolates the ordered pages and requires ChatGPT login', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'codex-image-test-'))
  t.after(() => rm(directory, { recursive: true, force: true }))
  const cli = join(directory, 'stub.mjs')
  await writeFile(cli, `#!/usr/bin/env node
import { readFileSync } from 'node:fs'
const args = process.argv.slice(2)
if (process.env.OPENAI_API_KEY || process.env.FIREUX_AI_API_KEY) process.exit(3)
if (args[0] === 'login') console.error(process.env.TEST_LOGIN)
else {
  const pages = args.flatMap((arg, i) => arg === '--image' ? [readFileSync(args[i + 1]).toString('hex')] : [])
  const schema = JSON.parse(readFileSync(args[args.indexOf('--output-schema') + 1], 'utf8'))
  console.log(JSON.stringify({ pages, schema, directory: process.cwd(), prompt: readFileSync(0, 'utf8') }))
}
`, { mode: 0o700 })
  const original = process.env
  t.after(() => { process.env = original })
  process.env = {
    ...original, NODE_ENV: 'development', FIREUX_CODEX_BIN: cli,
    OPENAI_API_KEY: 'unused', FIREUX_AI_API_KEY: 'unused', TEST_LOGIN: 'Logged in using ChatGPT',
  }
  const hooks = registerHooks({
    resolve(s, context, next) {
      if (s === '#imports') return { shortCircuit: true, url: 'data:text/javascript,export const useRuntimeConfig = () => ({})' }
      if (context.parentURL?.endsWith('.ts') && s.startsWith('.') && !s.endsWith('.ts')) return next(s + '.ts', context)
      return next(s, context)
    },
  })
  t.after(() => hooks.deregister())
  const { callCodexText } = await import('../packages/extensions/fireux-ai/src/runtime/server/utils/fireux-ai-codex.server.ts')
  const request = { task: 'extract_structured_data', input: 'Read the printed prices', outputJsonSchema: { type: 'object' } }
  const config = { mode: 'codex', enabled: true, provider: 'openai' }
  const pages = ['ffd8ff11', '89504e470d0a1a0a22']
  const images = pages.map(page => Buffer.from(page, 'hex'))
  const read = () => callCodexText(request, config, images)
  const result = await read()
  assert.ok(result.ok, result.reason)
  const output = JSON.parse(result.text)
  assert.deepEqual(output.pages, pages)
  assert.deepEqual(output.schema, request.outputJsonSchema)
  assert.equal(existsSync(output.directory), false)
  assert.equal(output.prompt.includes('ffd8ff11'), false)
  assert.equal((await callCodexText(request, config, [Buffer.from('bad')])).ok, false)
  assert.equal((await callCodexText(request, config, Array(9).fill(images[0]))).ok, false)
  process.env.TEST_LOGIN = 'Logged in using API key'
  assert.equal((await read()).ok, false)
  process.env.NODE_ENV = 'production'
  assert.equal((await read()).disabled, true)
})
