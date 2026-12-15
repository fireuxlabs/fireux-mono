// packages/extensions/fireux-kitchens/entities/Menu/server/update/identity.ts
import { createError } from 'h3'
import { isDefaultMenu } from '../../shared/defaults'
import { readMenuIdentity } from '../input'

export function identityChanges(menu: { id: string; name: string }, input: Record<string, unknown>) {
  const { action, ...identity } = input
  if (Object.keys(identity).some(field => field !== 'name' && field !== 'description')) {
    throw createError({ statusCode: 400, statusMessage: 'Provide Menu identity changes.' })
  }
  const changes = readMenuIdentity(identity)
  if (changes.name !== undefined && changes.name !== menu.name && isDefaultMenu(menu.id)) {
    throw createError({ statusCode: 409, statusMessage: 'Default Menu names are fixed.' })
  }
  if (!Object.keys(changes).length) throw createError({ statusCode: 400, statusMessage: 'Provide a Menu change.' })
  return changes
}
