// packages/ecosystem/fireux-misebox/shared/Item/item.ts
import type { Item } from 'fireux-core/item'

type AllergenStatus = 'contains' | 'confirmed-absent' | 'unknown'

/** Hospitality presentation supplied by the owner of an Item. */
export type MiseboxItem = Pick<Item, 'name'> & Partial<Pick<Item, 'id' | 'description' | 'image'>> & {
  item_kind?: 'food' | 'drink' | 'merchandise'
  culinarySource?: string
  ingredients?: readonly string[]
  allergens?: readonly { name: string; status: AllergenStatus }[]
  nutrition?: {
    basis: string
    energyKcal: number
    proteinGrams: number
  }
}
