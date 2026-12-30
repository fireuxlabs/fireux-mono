// packages/extensions/fireux-marketplace/src/runtime/marketplace-store/server/core/validation-canonical.ts
import { readFireuxEntityManagement } from 'fireux-core/runtime/app/utils/entity-management'
import {
  MARKETPLACE_STORE_STATES,
  type MarketplaceStore,
} from '../../models/marketplace.model.ts'
import { fail, keysOnly, record } from './validation-common'
import { normalizeMarketplaceStoreCreate } from './validation-input'

export function canonicalMarketplaceStore(
  id: string,
  value: unknown
): MarketplaceStore {
  const data = record(value)
  keysOnly(
    data,
    [
      'management',
      'slug',
      'name',
      'description',
      'locality',
      'image_url',
      'image_alt',
      'section_ids',
      'fulfilment_methods',
      'publication_state',
      'submitted_at',
      'published_at',
      'created',
      'updated',
    ],
    'Stored Store'
  )
  const normalized = normalizeMarketplaceStoreCreate({
    slug: data.slug,
    name: data.name,
    description: data.description,
    locality: data.locality,
    image_url: data.image_url,
    image_alt: data.image_alt,
    section_ids: data.section_ids,
    fulfilment_methods: data.fulfilment_methods,
  })
  if (
    !MARKETPLACE_STORE_STATES.includes(data.publication_state as never) ||
    !data.created ||
    !data.updated
  )
    fail('Stored Store is invalid.')
  const management = readFireuxEntityManagement(data.management)
  if (
    !management ||
    management.mode !== 'app' ||
    (['pending_review', 'published'].includes(
      data.publication_state as string
    ) &&
      !normalized.fulfilment_methods.length)
  ) {
    fail('Stored Store authority is invalid.')
  }
  return {
    id,
    management,
    ...normalized,
    publication_state:
      data.publication_state as MarketplaceStore['publication_state'],
    submitted_at: (data.submitted_at ||
      null) as MarketplaceStore['submitted_at'],
    published_at: (data.published_at ||
      null) as MarketplaceStore['published_at'],
    created: data.created as MarketplaceStore['created'],
    updated: data.updated as MarketplaceStore['updated'],
  }
}
