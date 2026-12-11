// packages/core/fireux-core/entities/AppUser/server/app-user.model.ts
export type WorkspaceReference = {
  type: string
  id: string
}

/** Stored fields at apps/{appId}/users/{uid}. The document path owns both IDs. */
export type AppUser = {
  myWorkspaces: WorkspaceReference[]
}
