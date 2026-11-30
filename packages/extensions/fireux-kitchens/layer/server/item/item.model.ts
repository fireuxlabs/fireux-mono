import type { ItemChoiceGroup } from '../../../src/runtime/kitchen/utils/item-choices'

export type ItemDocument = {
  name: string
  description?: string
  item_kind?: 'food' | 'drink'
  image?: string
  price?: number
  currency_code?: string
  choice_groups?: ItemChoiceGroup[]
}
