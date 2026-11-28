import type { FireuxStamps } from '../../models/fireux-stamps'

/** Stored fields at users/{uid}. The document path owns the ID. */
export type UserDocument = FireuxStamps & {
  handle: string
  display_name: string
  bio: string
  avatar: string
}
