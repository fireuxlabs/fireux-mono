// packages/core/fireux-core/entities/AppUser/server/app-user.model.ts
export const APP_USER_ROLES = ['user', 'admin', 'dev'] as const
export const APP_USER_SUBSCRIPTIONS = ['free', 'pro', 'business'] as const

export type WorkspaceReference = {
  type: string
  id: string
}

/** Stored fields at apps/{appId}/users/{uid}. The document path owns both IDs. */
export type AppUser = {
  role: (typeof APP_USER_ROLES)[number]
  subscription: (typeof APP_USER_SUBSCRIPTIONS)[number]
  myWorkspaces: WorkspaceReference[]
  primaryWorkspace?: WorkspaceReference
}
