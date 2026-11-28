import type { FireuxStamps } from '../../models/fireux-stamps'

export const APP_ROLES = ['global', 'tenant', 'standalone'] as const
type AppRole = (typeof APP_ROLES)[number]

/** Stored fields at apps/{appId}. The document path owns the ID. */
export type AppDocument = FireuxStamps & {
  context?: string
  name: string
  short_name?: string
  tagline?: string
  description?: string
  status: 'active' | 'inactive'
  social_links?: {
    website?: string
    twitter?: string
    github?: string
    linkedin?: string
    instagram?: string
    facebook?: string
    youtube?: string
    email?: string
  }
  media?: {
    thumbnail_url?: string
    logo_url?: string
    wordmark_light_url?: string
    wordmark_dark_url?: string
    cover_url?: string
  }
} & (
  | { role: 'standalone'; ecosystem_id?: string }
  | { role: Exclude<AppRole, 'standalone'>; ecosystem_id: string }
)
