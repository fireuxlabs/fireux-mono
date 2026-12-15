// packages/extensions/fireux-kitchens/entities/Menu/server/update/identity.ts
import { createError } from 'h3'
import { isDefaultMenu } from '../../shared/defaults'
import { readMenuTheme } from '../../shared/theme'
import type { MenuIdentityChanges } from '../../shared/menu.model'

export function identityChanges(menu: { id: string; name: string }, input: Record<string, unknown>) {
  const { action, ...identity } = input
  if (Object.keys(identity).some(field => field !== 'name' && field !== 'description' && field !== 'theme')) {
    throw createError({ statusCode: 400, statusMessage: 'Provide Menu identity changes.' })
  }
  const name = typeof identity.name === 'string' ? identity.name.trim() : undefined
  const description = typeof identity.description === 'string' ? identity.description.trim() : undefined
  if ('name' in identity && (!name || name.length > 80)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a Menu name of up to 80 characters.' })
  }
  if ('description' in identity && (description === undefined || description.length > 500)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a description of up to 500 characters.' })
  }

  const changes: MenuIdentityChanges = {}
  if (name !== undefined) changes.name = name
  if (description !== undefined) changes.description = description
  if ('theme' in identity) {
    const theme = readMenuTheme(identity.theme)
    if (!theme) throw createError({ statusCode: 400, statusMessage: 'Choose a supported Menu appearance.' })
    changes.theme = theme
  }
  if (changes.name !== undefined && changes.name !== menu.name && isDefaultMenu(menu.id)) {
    throw createError({ statusCode: 409, statusMessage: 'Default Menu names are fixed.' })
  }
  if (!Object.keys(changes).length) throw createError({ statusCode: 400, statusMessage: 'Provide a Menu change.' })
  return changes
}
