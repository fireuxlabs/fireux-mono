import test from 'node:test'
import assert from 'node:assert/strict'
import { cp, mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { assetAppDirectories, runAssetCheck } from './assets.mjs'
const kit = new URL('../../projects/templates/fireux-template/public/img/app/', import.meta.url)

test('asset discovery includes the starter and Apps without development ports', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'fireux-asset-cli-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const directories = ['projects/templates/starter', 'projects/example/parent/native']
  for (const path of directories) {
    await mkdir(join(root, path), { recursive: true })
    await writeFile(join(root, path, 'package.json'), '{}')
    await writeFile(join(root, path, 'nuxt.config.ts'), 'export default {}')
    await cp(kit, join(root, path, 'public/img/app'), { recursive: true })
  }
  assert.deepEqual(
    assetAppDirectories(root),
    directories.map((path) => join(root, path)).sort()
  )
  const output = []
  assert.equal(await runAssetCheck([], root, (line) => output.push(line)), 0)
  assert.match(output.at(-1), /16\/16.*2 Apps/)
  const rootIcon = join(root, directories[0], 'public/favicon.ico')
  await cp(new URL('favicon.ico', kit), rootIcon)
  assert.equal(await runAssetCheck([], root, (line) => output.push(line)), 1)
  assert.ok(output.some((line) => /starter.*public\/favicon.ico: Use public\/img\/app\/favicon.ico/.test(line)))
  await rm(rootIcon)
  await rm(join(root, directories[0], 'public/img/app/logo.png'))
  assert.equal(await runAssetCheck([], root, (line) => output.push(line)), 1)
  assert.ok(output.some((line) => /starter.*logo.png: Missing file/.test(line)))
  await assert.rejects(runAssetCheck(['outside'], root), /Choose a Nuxt App/)
})
