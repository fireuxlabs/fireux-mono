// packages/extensions/fireux-marketplace/entities/Shop/server/input.ts
import { createError } from 'h3'
import {
  httpsUrl, keysOnly, marketplaceSlug, marketplaceText, MarketplaceValidationError, optionalText, record,
} from '../../../src/runtime/marketplace-store/server/core/validation-common'
import type { ShopCreate, ShopUpdate } from '../shared/shop.model'

const fields = ['name', 'description', 'image_url', 'image_alt'] as const

export function readShopDraft(input: unknown, current?: ShopCreate) {
  const data = record(input)
  if (!Object.keys(data).length) throw createError({ statusCode: 400 })
  try {
    keysOnly(data, current ? fields : ['slug', ...fields], 'Shop')
    const source = { ...current, ...data }
    const draft = {
      slug: marketplaceSlug(source.slug),
      name: marketplaceText(source.name, 'Shop name', 2, 80),
      description: marketplaceText(source.description, 'Shop description', 10, 1000),
      image_url: httpsUrl(source.image_url, 'Image'),
      image_alt: optionalText(source.image_alt, 'Image description', 180),
    }
    const changes: ShopUpdate = {}
    for (const key of fields) {
      if (Object.hasOwn(data, key)) changes[key] = draft[key]
    }
    return { draft, changes }
  } catch (error) {
    if (error instanceof MarketplaceValidationError) throw createError({ statusCode: 400, statusMessage: error.message })
    throw error
  }
}
