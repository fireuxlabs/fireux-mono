// packages/ecosystem/fireux-misebox/shared/Item/item.ts
type AllergenStatus = 'contains' | 'confirmed-absent' | 'unknown'

/** Hospitality presentation supplied by the owner of an Item. */
export type MiseboxItem = {
  name: string
  id?: string
  description?: string
  image?: string
  category?: 'food' | 'drink' | 'merchandise'
  culinarySource?: string
  ingredients?: readonly string[]
  allergens?: readonly { name: string; status: AllergenStatus }[]
  nutrition?: {
    basis: string
    energyKcal: number
    proteinGrams: number
  }
}
