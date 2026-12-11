import type { FireuxStamps } from 'fireux-core/runtime/models/utils/stamps.model'

export type MenuThemeMode = 'kitchen' | 'default'

export type MenuStatus = 'draft' | 'published' | 'archived'

export type MenuDocument = {
  url: string
  name: string
  type: string
  storage_path: string
}

export type Menu = FireuxStamps & {
  id: string
  slug: string
  name: string
  /** Optional Workspace label; customers see name. */
  internal_name?: string
  /** Internal operator background; omitted from public projections. */
  context?: string
  description?: string
  status: MenuStatus
  sort_order: number
  theme_mode?: MenuThemeMode
  schedule?: 'regular' | 'daily'
  /** Explicit public specials-board purpose; a daily schedule alone is not a special. */
  purpose?: 'specials'
  /** Dates explicitly released for public browsing; content remains section-owned. */
  published_dates?: string[]
  audience?: 'public' | 'private_link' | 'protected_group'
  format: 'interactive' | 'document'
  doc?: MenuDocument
}
