// packages/extensions/fireux-workspace/server/identity.ts
import { FieldValue, type DocumentSnapshot } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { WorkspaceEntity } from '../shared/entity'
import { contactFields, identityError, type IdentityFields } from '../shared/identity'
import { regionalError, regionalFields } from '../shared/settings'

// Only changed leaves are written. A blank optional field clears just that leaf.
export function identityPatch(input: unknown, fields: IdentityFields, doc: DocumentSnapshot) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw createError({ statusCode: 400 })
  const { identity, ...base } = input as Partial<WorkspaceEntity>
  const result = Object.keys(base).length ? readEntityFields(base) : { changes: {} }
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
  const patch: Record<string, string | FieldValue> = { ...result.changes }
  if (identity !== undefined) {
    if (identity?.constructor !== Object || !Object.keys(identity).length) throw createError({ statusCode: 400 })
    const current = doc.get('identity')
    if (current !== undefined && current?.constructor !== Object) throw createError({ statusCode: 409 })
    for (const [key, raw] of Object.entries(identity)) {
      if ((!Object.hasOwn(contactFields, key) && !Object.hasOwn(regionalFields, key) && !Object.hasOwn(fields, key)) || typeof raw !== 'string') {
        throw createError({ statusCode: 400 })
      }
      if (current?.[key] !== undefined && typeof current[key] !== 'string') throw createError({ statusCode: 409 })
      const value = raw.trim()
      const error = Object.hasOwn(regionalFields, key) ? regionalError(key, value) : identityError(key, value)
      if (error) throw createError({ statusCode: 400, statusMessage: error })
      patch[`identity.${key}`] = value || FieldValue.delete()
    }
  }
  if (!Object.keys(patch).length) throw createError({ statusCode: 400 })
  return { changes: result.changes, patch }
}
