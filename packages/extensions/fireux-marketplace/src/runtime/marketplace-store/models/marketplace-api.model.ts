// packages/extensions/fireux-marketplace/src/runtime/marketplace-store/models/marketplace-api.model.ts
import type {
  MarketplaceFulfilmentMethod,
  MarketplaceLocality,
  MarketplaceStore,
  MarketplaceStoreState,
} from './marketplace.model.ts'

export type MarketplaceStoreCreateIntent = Pick<
  MarketplaceStore,
  | 'slug'
  | 'name'
  | 'description'
  | 'locality'
  | 'image_url'
  | 'image_alt'
  | 'section_ids'
  | 'fulfilment_methods'
>

export type MarketplaceStorePatchIntent = Partial<
  Omit<MarketplaceStoreCreateIntent, 'slug' | 'fulfilment_methods'>
>

export type MarketplaceStoreDirectoryEntry = {
  id: string
  slug: string
  name: string
  description: string
  locality: MarketplaceLocality
  image_url: string
  image_alt: string
  section_ids: string[]
  fulfilment_methods: MarketplaceFulfilmentMethod[]
  publication_state?: MarketplaceStoreState
}

export type MarketplaceStoreDirectoryPage = {
  items: MarketplaceStoreDirectoryEntry[]
  truncated: boolean
}

export type MarketplaceStoreDetailResponse = {
  store: MarketplaceStoreDirectoryEntry
}

export type ManagedMarketplaceStoresResponse = {
  items: MarketplaceStore[]
  role: 'user' | 'admin' | 'dev'
  truncated: boolean
}

export type ManagedMarketplaceStoreResponse = {
  store: MarketplaceStore
}

export type MarketplaceStoreModerationIntent = {
  action: 'approve' | 'return' | 'pause'
}

export type MarketplaceMutationResponse<T> = {
  ok: true
  item: T
}

export type MarketplaceAdminStoresResponse = {
  items: MarketplaceStore[]
  truncated: boolean
}

export type MarketplaceStorePublishedState = Extract<
  MarketplaceStoreState,
  'published'
>
