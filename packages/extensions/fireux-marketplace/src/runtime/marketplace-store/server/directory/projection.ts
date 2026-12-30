// packages/extensions/fireux-marketplace/src/runtime/marketplace-store/server/directory/projection.ts
import type { MarketplaceStoreDirectoryEntry } from '../../models/marketplace-api.model.ts'
import type { MarketplaceStore } from '../../models/marketplace.model.ts'

function projectStore(store: MarketplaceStore): MarketplaceStoreDirectoryEntry {
  return {
    id: store.id,
    slug: store.slug,
    name: store.name,
    description: store.description,
    locality: store.locality,
    image_url: store.image_url,
    image_alt: store.image_alt,
    section_ids: store.section_ids,
    fulfilment_methods: store.fulfilment_methods,
  }
}

export function projectMarketplaceStoreDirectoryEntry(
  store: MarketplaceStore
): MarketplaceStoreDirectoryEntry | null {
  return store.publication_state === 'published' ? projectStore(store) : null
}

export function projectMarketplaceStoreDirectoryPreview(
  store: MarketplaceStore
): MarketplaceStoreDirectoryEntry {
  return { ...projectStore(store), publication_state: store.publication_state }
}
