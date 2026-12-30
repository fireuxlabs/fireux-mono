// packages/extensions/fireux-businesses/entities/Business/server/input.ts
import { createError } from 'h3'
import type { BusinessUpdate } from '../shared/business.model'

export function readBusinessChanges(input: unknown): BusinessUpdate {
  if (!input || typeof input !== 'object' || Array.isArray(input) || !Object.keys(input).length) {
    throw createError({ statusCode: 400 })
  }

  const changes: BusinessUpdate = {}
  for (const [key, value] of Object.entries(input)) {
    if ((key !== 'name' && key !== 'description') || typeof value !== 'string') throw createError({ statusCode: 400 })
    const text = value.trim()
    if (key === 'name' ? !text || text.length > 120 : text.length > 2000) throw createError({ statusCode: 400 })
    changes[key] = text
  }
  return changes
}
