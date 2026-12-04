import assert from 'node:assert/strict'
import test from 'node:test'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../../../../../', import.meta.url))

test('the native Library routes are available only in development', () => {
  const output = mkdtempSync(join(tmpdir(), 'fireux-library-'))
  try {
    const result = execFileSync(process.execPath, ['--input-type=module'], {
      cwd: join(root, 'projects/fireux/fireux-app'),
      env: { ...process.env, CI: 'true', NUXT_TELEMETRY_DISABLED: '1' },
      encoding: 'utf8',
      timeout: 120000,
      input: `
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { loadNuxt, build } from ${JSON.stringify(import.meta.resolve('nuxt'))}
for (const dev of [false, true]) {
  const output = join(${JSON.stringify(output)}, String(dev))
  const nuxt = await loadNuxt({ cwd: process.cwd(), ready: true, overrides: { dev, _prepare: true, buildDir: output, telemetry: false, devtools: { enabled: false } } })
  try {
    await build(nuxt)
    const flatten = (pages) => pages.flatMap(page => [page, ...flatten(page.children || [])])
    const pages = flatten(nuxt.apps.default.pages)
    const paths = pages.map(page => page.path)
    assert.ok(paths.includes('/'))
    for (const path of ['/docs', '/docs/components', '/docs/components/item', '/docs/components/layouts']) {
      assert.equal(paths.includes(path), dev, path)
    }
  } finally { await nuxt.close() }
}
console.log('Library boundaries passed')
`,
    })
    assert.match(result, /Library boundaries passed/)
  } finally {
    rmSync(output, { recursive: true, force: true })
  }
})
