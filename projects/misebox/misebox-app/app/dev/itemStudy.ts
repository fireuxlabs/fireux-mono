// projects/misebox/misebox-app/app/dev/itemStudy.ts
import type { KitchenItem } from 'fireux-kitchens/entities/Kitchen/records/Item/shared/item.model'

export const tortillaStudy = {
  item: {
    id: 'tortilla',
    name: 'Tortilla de Patata',
    description: 'Golden Spanish omelette with tender sliced potatoes and slow-cooked onions.',
    image: '/img/item/tortilla-study.jpg',
    category: 'food',
  } satisfies KitchenItem,
  ingredients: 'Potatoes, eggs, onion, olive oil and sea salt.',
  allergens: 'Contains egg.',
}

export const menuStudyCurrency = 'CHF'

export const menuPriceStudy = [
  {
    id: 'lunch',
    name: 'Lunch Menu',
    description: 'Lunch service',
    items: [{ id: 'lunch-tortilla', item_id: tortillaStudy.item.id, price: 12 }],
  },
  {
    id: 'evening',
    name: 'Evening Menu',
    description: 'Evening service',
    items: [{ id: 'evening-tortilla', item_id: tortillaStudy.item.id, price: 16 }],
  },
]
