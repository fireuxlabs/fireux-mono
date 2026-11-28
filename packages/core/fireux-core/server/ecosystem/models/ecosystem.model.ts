import type { FireuxStamps } from '../../models/fireux-stamps'

export const ECOSYSTEM_STATUSES = ['active', 'inactive'] as const
export type EcosystemStatus = (typeof ECOSYSTEM_STATUSES)[number]

/** Stored fields at ecosystems/{ecosystemId}. The document path owns the ID. */
export type EcosystemDocument = FireuxStamps & {
  /** Saved AI context; public projections omit this field. */
  context?: string
  /** Optional relationship used by FireUX Project management. */
  project_id?: string
  status: EcosystemStatus
  name: string
  description?: string
  image_url?: string
  website_url?: string
}
