// packages/extensions/fireux-kitchens/entities/Menu/server/validation.ts
import { createError } from 'h3'
import type { MenuIdentityChanges } from './menu.model'

export function readMenuIdentity(input: Record<string, unknown>): MenuIdentityChanges {
  const name = typeof input.name === 'string' ? input.name.trim() : undefined
  const description = typeof input.description === 'string' ? input.description.trim() : undefined
  if ('name' in input && (!name || name.length > 80)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a Menu name of up to 80 characters.' })
  }
  if ('description' in input && (description === undefined || description.length > 500)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a description of up to 500 characters.' })
  }

  return {
    ...(name !== undefined && { name }),
    ...(description !== undefined && { description }),
  }
}
