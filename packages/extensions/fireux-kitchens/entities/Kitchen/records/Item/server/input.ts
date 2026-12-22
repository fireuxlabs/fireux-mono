// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/server/input.ts
import { createError } from 'h3'
import { isItemCategory, type KitchenItemChanges } from '../shared/item.model'

export function readItemInput(input: unknown): KitchenItemChanges {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw createError({ statusCode: 400, statusMessage: 'Provide Item changes.' })
  }
  const fields = Object.keys(input)
  if (!fields.length || fields.some(field => field !== 'name' && field !== 'description' && field !== 'category' && field !== 'available')) {
    throw createError({ statusCode: 400, statusMessage: 'Provide supported Item changes.' })
  }

  const changes: KitchenItemChanges = {}
  const { name, description, category, available } = input as Record<string, unknown>
  if (fields.includes('name')) {
    if (typeof name !== 'string' || !name.trim()) {
      throw createError({ statusCode: 400, statusMessage: 'Enter an Item name.' })
    }
    changes.name = name.trim()
  }
  if (fields.includes('description')) {
    if (typeof description !== 'string') {
      throw createError({ statusCode: 400, statusMessage: 'Enter a description as text.' })
    }
    changes.description = description.trim()
  }
  if (fields.includes('category')) {
    if (!isItemCategory(category)) {
      throw createError({ statusCode: 400, statusMessage: 'Choose a valid Item category.' })
    }
    changes.category = category
  }
  if (fields.includes('available')) {
    if (typeof available !== 'boolean') {
      throw createError({ statusCode: 400, statusMessage: 'Availability must be true or false.' })
    }
    changes.available = available
  }
  return changes
}
