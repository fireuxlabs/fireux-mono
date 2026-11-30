import type { ItemChoiceGroup } from '../../../src/runtime/kitchen/utils/item-choices'

export type KitchenItem = Item & {
  item_kind?: 'food' | 'drink'
  choice_groups?: ItemChoiceGroup[]
}

export type KitchenItemDocument = Omit<KitchenItem, 'id'>
