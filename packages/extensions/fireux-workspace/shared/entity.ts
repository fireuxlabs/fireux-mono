// packages/extensions/fireux-workspace/shared/entity.ts
export type WorkspaceEntity = { name: string; description: string; identity?: Record<string, string> }

export type WorkspaceLogo = { revision: string; image?: string }
