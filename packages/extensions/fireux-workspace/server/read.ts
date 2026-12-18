// packages/extensions/fireux-workspace/server/read.ts
import { createError } from 'h3'

export type WorkspaceRef = {
  type: string
  id: string
}

function isWorkspaceRef(value: unknown): value is WorkspaceRef {
  if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).length !== 2) return false
  const { type, id } = value as Record<string, unknown>
  return typeof type === 'string' && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(type)
    && isFirestoreDocumentId(id)
}

export function readWorkspaceRefs(value: unknown): WorkspaceRef[] {
  if (value === undefined) return []
  if (!Array.isArray(value) || !value.every(isWorkspaceRef)) {
    throw createError({ statusCode: 409, statusMessage: 'Invalid Workspace references' })
  }
  return value.map(({ type, id }) => ({ type, id }))
}
