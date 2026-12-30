// packages/core/fireux-core/shared/utils/entity-fields.ts
type Changes = { name?: string; description?: string }

export const entityNameLimit = 80
export const entityDescriptionLimit = 500

export function readEntityFields(input: unknown): { changes: Changes } | { error: string } {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { error: 'Provide changes.' }

  const changes: Changes = {}
  for (const [field, value] of Object.entries(input)) {
    if (field === 'name') {
      if (typeof value !== 'string' || !value.trim() || value.trim().length > entityNameLimit) {
        return { error: `Enter a name of up to ${entityNameLimit} characters.` }
      }
      changes.name = value.trim()
    } else if (field === 'description') {
      if (typeof value !== 'string' || value.trim().length > entityDescriptionLimit) {
        return { error: `Enter a description of up to ${entityDescriptionLimit} characters.` }
      }
      changes.description = value.trim()
    } else {
      return { error: 'Unsupported field.' }
    }
  }
  return Object.keys(changes).length ? { changes } : { error: 'Provide changes.' }
}
