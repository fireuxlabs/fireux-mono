/** Stored fields at users/{uid}. The document path owns the ID. */
export type UserDocument = {
  handle: string
  display_name: string
  bio: string
  avatar: string
}
