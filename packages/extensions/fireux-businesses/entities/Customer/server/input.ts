// packages/extensions/fireux-businesses/entities/Customer/server/input.ts
import { createError } from 'h3'
import type { CustomerUpdate } from '../shared/customer.model'

export function customerFields(input: unknown): CustomerUpdate {
  if (!input || typeof input !== 'object' || Array.isArray(input) || !Object.keys(input).length) {
    throw createError({ statusCode: 400 })
  }
  const fields: CustomerUpdate = {}
  for (const [key, raw] of Object.entries(input)) {
    if (typeof raw !== 'string') throw createError({ statusCode: 400 })
    const value = raw.trim()
    if (key === 'name' && value && value.length <= entityNameLimit) fields.name = value
    else if (key === 'email' && value.length <= 254 && (!value || /^[^\s@]+@[^\s@]+$/.test(value))) fields.email = value
    else if (key === 'phone' && value.length <= 40) fields.phone = value
    else throw createError({ statusCode: 400, statusMessage: 'Invalid customer field' })
  }
  return fields
}
