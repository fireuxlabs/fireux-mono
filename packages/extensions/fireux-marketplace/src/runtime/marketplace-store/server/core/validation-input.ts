// packages/extensions/fireux-marketplace/src/runtime/marketplace-store/server/core/validation-input.ts
import type {
  MarketplaceStoreCreateIntent,
  MarketplaceStorePatchIntent,
} from '../../models/marketplace-api.model.ts'
import {
  fulfilmentMethods,
  httpsUrl,
  keysOnly,
  locality,
  marketplaceSlug,
  marketplaceText,
  optionalText,
  record,
  stringIds,
  fail,
} from './validation-common'

export function normalizeMarketplaceStoreCreate(
  value: unknown
): MarketplaceStoreCreateIntent {
  const data = record(value)
  keysOnly(
    data,
    [
      'slug',
      'name',
      'description',
      'locality',
      'image_url',
      'image_alt',
      'section_ids',
      'fulfilment_methods',
    ],
    'Store'
  )
  return {
    slug: marketplaceSlug(data.slug),
    name: marketplaceText(data.name, 'Store name', 2, 80),
    description: marketplaceText(
      data.description,
      'Store description',
      10,
      1000
    ),
    locality: locality(data.locality),
    image_url: httpsUrl(data.image_url, 'Store image URL'),
    image_alt: optionalText(data.image_alt, 'Store image description', 180),
    section_ids: stringIds(data.section_ids, 'Store sections', 10),
    fulfilment_methods: fulfilmentMethods(
      data.fulfilment_methods,
      'Fulfilment methods',
      false
    ),
  }
}

export function normalizeMarketplaceStorePatch(
  value: unknown
): MarketplaceStorePatchIntent {
  const data = record(value)
  keysOnly(
    data,
    [
      'name',
      'description',
      'locality',
      'image_url',
      'image_alt',
      'section_ids',
    ],
    'Store patch'
  )
  if (!Object.keys(data).length)
    fail('Store patch must change at least one field.')
  return {
    ...('name' in data
      ? { name: marketplaceText(data.name, 'Store name', 2, 80) }
      : {}),
    ...('description' in data
      ? {
          description: marketplaceText(
            data.description,
            'Store description',
            10,
            1000
          ),
        }
      : {}),
    ...('locality' in data ? { locality: locality(data.locality) } : {}),
    ...('image_url' in data
      ? { image_url: httpsUrl(data.image_url, 'Store image URL') }
      : {}),
    ...('image_alt' in data
      ? {
          image_alt: optionalText(
            data.image_alt,
            'Store image description',
            180
          ),
        }
      : {}),
    ...('section_ids' in data
      ? { section_ids: stringIds(data.section_ids, 'Store sections', 10) }
      : {}),
  }
}
