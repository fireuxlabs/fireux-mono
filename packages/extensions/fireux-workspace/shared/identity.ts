// packages/extensions/fireux-workspace/shared/identity.ts
import { readRegional, type RegionalSettings } from './settings'

export const contactFields = {
  website: 'Website',
  email: 'Email',
  telephone: 'Telephone',
  address: 'Address',
}

export type IdentityFields = Record<string, string>
export type IdentityText<Fields extends IdentityFields> = RegionalSettings & Partial<Record<keyof typeof contactFields | keyof Fields, string>>

export function identityError(key: string, value: string) {
  if (!value) return
  if (value.length > (key === 'address' ? 500 : 254)) return 'Value is too long.'
  if (key === 'website') {
    const url = URL.parse(value)
    if (!url || !['https:', 'http:'].includes(url.protocol) || url.username || url.password) {
      return 'Enter a website starting with https:// or http://.'
    }
  }
  if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address.'
}

export function readIdentity(id: string, data: Record<string, unknown>, fields: IdentityFields) {
  const { name, description, identity: stored } = data
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  const values = stored && typeof stored === 'object' ? stored as Record<string, unknown> : {}
  const identity = readRegional(values)
  for (const key of Object.keys({ ...contactFields, ...fields })) {
    const value = values[key]
    if (typeof value === 'string') identity[key] = value
  }
  return { id, name, description, identity }
}
