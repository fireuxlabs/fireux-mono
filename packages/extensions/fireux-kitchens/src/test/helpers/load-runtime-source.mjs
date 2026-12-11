import { readFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { compileFunction } from 'node:vm'
export function loadRuntimeSource(
  path,
  names,
  dependencies = {},
  transform = (source) => source
) {
  const source = readFileSync(
    new URL('../../runtime/' + path + '.ts', import.meta.url),
    'utf8'
  )
    .replace(/^import[\s\S]*?from ['"][^'"]+['"]\n/gm, '')
    .replace(/^export /gm, '')
  return compileFunction(
    transform(stripTypeScriptTypes(source)) + '; return { ' + names + ' }',
    Object.keys(dependencies)
  )(...Object.values(dependencies))
}
