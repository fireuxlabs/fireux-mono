// packages/extensions/fireux-projects/entities/Project/server/delete.ts
import { createError } from 'h3'

// An editing reference cannot authorise removal of other participants’ references.
export function deleteProject(): never {
  throw createError({ statusCode: 403, statusMessage: 'Project delete is not authorised.' })
}
