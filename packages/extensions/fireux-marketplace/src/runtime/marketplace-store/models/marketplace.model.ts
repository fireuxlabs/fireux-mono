// packages/extensions/fireux-marketplace/src/runtime/marketplace-store/models/marketplace.model.ts
export const MarketplaceStoreStorage = {
  shape: 'root',
  path: 'marketplace-stores/{storeId}',
  collection: 'marketplace-stores',
  idParam: 'storeId',
} as const

export const MarketplaceStoreTeamStorage = {
  shape: 'scoped',
  path: 'marketplace-stores/{storeId}/team/{userId}',
  collection: 'team',
  parent: 'marketplace-store',
  idParam: 'userId',
} as const

export const MARKETPLACE_STORE_STATES = [
  'draft',
  'pending_review',
  'published',
  'paused',
] as const
export type MarketplaceStoreState = (typeof MARKETPLACE_STORE_STATES)[number]

export const MARKETPLACE_FULFILMENT_METHODS = [
  'collection',
  'local_delivery',
] as const
export type MarketplaceFulfilmentMethod =
  (typeof MARKETPLACE_FULFILMENT_METHODS)[number]

export type MarketplaceLocality = {
  label: string
  postal_code: string
}

type MarketplaceTimestamp = { seconds: number; nanoseconds: number }
type MarketplaceAudit = {
  created: { at: MarketplaceTimestamp; by: string; app_id: string }
  updated: { at: MarketplaceTimestamp; by: string }
}

export type MarketplaceStore = MarketplaceAudit & {
  id: string
  management:
    | { mode: 'root' }
    | { mode: 'workspace' }
    | { mode: 'app'; app_id: string }
  slug: string
  name: string
  description: string
  locality: MarketplaceLocality
  image_url: string
  image_alt: string
  section_ids: string[]
  fulfilment_methods: MarketplaceFulfilmentMethod[]
  publication_state: MarketplaceStoreState
  submitted_at: MarketplaceTimestamp | null
  published_at: MarketplaceTimestamp | null
}
