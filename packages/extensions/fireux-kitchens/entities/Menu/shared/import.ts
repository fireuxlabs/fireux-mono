// packages/extensions/fireux-kitchens/entities/Menu/shared/import.ts
import type { ItemCategory, KitchenItem } from '../../Item/shared/item.model'

export class MenuReadError extends Error {}

export type ImportChoice = { name: string; price: string; description?: string }
export type ImportRow = Pick<KitchenItem, 'name' | 'description'> & {
  category: ItemCategory
  price: string
  options: ImportChoice[]
  extras: ImportChoice[]
}
export type ImportSection = { name: string; rows: ImportRow[] }
export type MenuImport = {
  name: string
  description: string
  currency: string
  source: string
  sections: ImportSection[]
}
