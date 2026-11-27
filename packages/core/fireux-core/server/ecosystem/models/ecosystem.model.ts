import type { FireuxStamps } from '../../../shared/contracts/fireux-stamps'

export const ECOSYSTEM_STATUSES = ['active', 'inactive'] as const
export type EcosystemStatus = (typeof ECOSYSTEM_STATUSES)[number]

export type Ecosystem = {
  /** Supplied by the document path, not stored in the document. */
  id: string
  /** Saved AI context; public projections omit this field. */
  context?: string
  created: FireuxStamps['created']
  updated: FireuxStamps['updated']
  /** Optional relationship used by FireUX Project management. */
  project_id?: string
  status: EcosystemStatus
  name: string
  description?: string
  image_url?: string
  website_url?: string
}
