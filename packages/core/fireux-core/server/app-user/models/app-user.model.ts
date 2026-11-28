import type { FireuxStamps } from '../../models/fireux-stamps'

export const APP_USER_ROLES = ['user', 'admin', 'dev'] as const
export const APP_USER_SUBSCRIPTIONS = ['free', 'pro', 'business'] as const

/** Stored fields at apps/{appId}/users/{uid}. The document path owns both IDs. */
export type AppUserDocument = FireuxStamps & {
  role: (typeof APP_USER_ROLES)[number]
  subscription: (typeof APP_USER_SUBSCRIPTIONS)[number]
}
