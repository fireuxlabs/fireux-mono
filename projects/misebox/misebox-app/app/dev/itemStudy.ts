// projects/misebox/misebox-app/app/dev/itemStudy.ts
import type { KitchenItem } from 'fireux-kitchens/entities/Kitchen/records/Item/shared/item.model'
import type { Menu } from 'fireux-kitchens/entities/Menu/shared/menu.model'

export const tortillaStudy = {
  item: {
    id: 'tortilla',
    name: 'Tortilla de Patata',
    description: 'Golden Spanish omelette with tender sliced potatoes and slow-cooked onions.',
    image: '/img/item/tortilla-study.jpg',
    item_kind: 'food',
    available: true,
  } satisfies KitchenItem,
  ingredients: 'Potatoes, eggs, onion, olive oil and sea salt.',
  allergens: 'Contains egg.',
}

export const menuStudyCurrency = 'CHF'

export const previouslyRecordedPrice = { amount: 14, currency: 'CHF' }

const { id, name, image } = tortillaStudy.item

export const menuPriceStudy = [
  {
    id: 'lunch',
    name: 'Lunch Menu',
    description: 'Lunch service',
    visible: true,
    items: [{ item_id: id, name, image, price: 12 }],
  },
  {
    id: 'evening',
    name: 'Evening Menu',
    description: 'Evening service',
    visible: true,
    items: [{ item_id: id, name, image, price: 16 }],
  },
] satisfies Menu[]
