// projects/misebox/misebox-app/app/dev/itemStudy.ts

export const tortillaStudy = {
  item: {
    id: 'tortilla',
    name: 'Tortilla de Patata',
    description: 'Golden Spanish omelette with tender sliced potatoes and slow-cooked onions.',
    image: '/img/item/tortilla-study.jpg',
    category: 'food' as const,
    available: true,
  },
  ingredients: 'Potatoes, eggs, onion, olive oil and sea salt.',
  allergens: 'Contains egg.',
}

export const itemExamples = [
  {
    id: 'octopus-roll',
    name: 'Octopus Roll',
    description: 'Grilled octopus, pickled onions and herb oil in a toasted roll.',
    image: '/img/item/food-item.png',
    category: 'food' as const,
    available: true,
  },
  tortillaStudy.item,
  {
    id: 'iced-tea',
    name: 'Iced Tea',
    description: 'Black tea with lemon and garden mint.',
    category: 'drink' as const,
    available: true,
  },
  {
    id: 'sourdough',
    name: 'Roasted Mushroom and Caramelised Onion Sourdough',
    description: 'Open sandwich with thyme butter, roasted garlic and parsley, served with a small salad of bitter leaves and cider dressing.',
    category: 'food' as const,
    available: false,
  },
]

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
