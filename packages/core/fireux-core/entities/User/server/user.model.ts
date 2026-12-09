// packages/core/fireux-core/entities/User/server/user.model.ts
/** Stored fields at users/{uid}. The document path owns the ID. */
export type User = {
  handle: string
  display_name: string
  bio: string
  avatar: string
}
