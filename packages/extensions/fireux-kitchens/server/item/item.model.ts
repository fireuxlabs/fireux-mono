// packages/extensions/fireux-kitchens/server/item/item.model.ts
import type { Item } from 'fireux-core/item'
import type { ItemChoiceGroup } from '../../src/runtime/kitchen/utils/item-choices'

export type KitchenItem = Item & {
  item_kind?: 'food' | 'drink' | 'merchandise'
}

export type KitchenItemDocument = Omit<KitchenItem, 'id'> & {
  currency_code?: string
  choice_groups?: ItemChoiceGroup[]
}
