// packages/extensions/fireux-workspace/shared/entity.ts
export type WorkspaceEntity = { name: string; description: string }

export const workspaceNameLimit = 80
export const workspaceDescriptionLimit = 500

export function readWorkspaceChanges(input: unknown): { changes: Partial<WorkspaceEntity> } | { error: string } {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { error: 'Provide changes.' }

  const changes: Partial<WorkspaceEntity> = {}
  for (const [field, value] of Object.entries(input)) {
    if (field === 'name') {
      if (typeof value !== 'string' || !value.trim() || value.trim().length > workspaceNameLimit) {
        return { error: `Enter a name of up to ${workspaceNameLimit} characters.` }
      }
      changes.name = value.trim()
    } else if (field === 'description') {
      if (typeof value !== 'string' || value.trim().length > workspaceDescriptionLimit) {
        return { error: `Enter a description of up to ${workspaceDescriptionLimit} characters.` }
      }
      changes.description = value.trim()
    } else {
      return { error: 'Unsupported field.' }
    }
  }
  return Object.keys(changes).length ? { changes } : { error: 'Provide changes.' }
}
