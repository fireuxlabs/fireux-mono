// packages/extensions/fireux-products/entities/Product/server/input.ts
import { createError } from 'h3'
import type { ProductInput } from '../shared/product.model'

export function readProductInput(input: unknown): Partial<ProductInput> {
  if (!input || typeof input !== 'object' || Array.isArray(input) || !Object.keys(input).length ||
    Object.keys(input).some(key => !['name', 'kind', 'description'].includes(key))) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Product fields.' })
  }
  const fields: Partial<ProductInput> = {}
  if ('name' in input) {
    if (typeof input.name !== 'string' || !input.name.trim()) throw createError({ statusCode: 400 })
    fields.name = input.name.trim()
  }
  if ('description' in input) {
    if (typeof input.description !== 'string') throw createError({ statusCode: 400 })
    fields.description = input.description.trim()
  }
  if ('kind' in input) {
    if (input.kind !== 'concept' && input.kind !== 'product') throw createError({ statusCode: 400 })
    fields.kind = input.kind
  }
  return fields
}
