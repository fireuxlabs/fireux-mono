// projects/misebox/misebox-app/app/dev/miseboxItemStudy.ts
import type { Item } from 'fireux-core/item'

type AllergenStatus = 'contains' | 'confirmed-absent' | 'unknown'

export type MiseboxItemStudy = Omit<Item, 'price' | 'item_kind'> & {
  item_kind: 'food' | 'drink' | 'merchandise'
  culinarySource: string
  ingredients: readonly string[]
  allergens: readonly { name: string; status: AllergenStatus }[]
  nutrition: {
    basis: string
    energyKcal: number
    proteinGrams: number
  }
}

const servingImage = '/img/item/margherita-study.jpg'

export const kitchenMargherita = {
  id: 'kitchen-margherita-study',
  name: 'Kitchen-made Margherita',
  image: servingImage,
  description: 'A wood-fired pizza finished with fresh basil.',
  item_kind: 'food',
  culinarySource: 'Illustrative Kitchen recipe',
  ingredients: ['Wheat flour', 'Tomatoes', 'Mozzarella', 'Fresh basil', 'Olive oil'],
  allergens: [
    { name: 'Wheat', status: 'contains' },
    { name: 'Milk', status: 'contains' },
    { name: 'Egg', status: 'confirmed-absent' },
  ],
  nutrition: { basis: 'Per 1 pizza (320 g)', energyKcal: 780, proteinGrams: 32 },
} satisfies MiseboxItemStudy

export const supplierMargherita = {
  id: 'supplier-margherita-study',
  name: 'Supplier-packaged Margherita',
  image: servingImage,
  description: 'A frozen Margherita for oven finishing. Shown as a serving suggestion.',
  item_kind: 'food',
  culinarySource: 'Illustrative Supplier label',
  ingredients: ['Wheat flour', 'Tomatoes', 'Mozzarella', 'Rapeseed oil', 'Dried basil'],
  allergens: [
    { name: 'Wheat', status: 'contains' },
    { name: 'Milk', status: 'contains' },
    { name: 'Egg', status: 'unknown' },
  ],
  nutrition: { basis: 'Per 100 g as sold', energyKcal: 232, proteinGrams: 9.2 },
} satisfies MiseboxItemStudy
