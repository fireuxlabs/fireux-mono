// packages/extensions/fireux-kitchens/shared/Kitchen/records/Item/item.model.ts
import { isCurrency } from 'fireux-core/currency'
import { isItemPrice, type Item } from 'fireux-core/item'

export type KitchenItem = Item & {
  item_kind?: 'food' | 'drink' | 'merchandise'
  currency_code?: string
}

export function isKitchenItemKind(kind: unknown): kind is NonNullable<KitchenItem['item_kind']> {
  return kind === 'food' || kind === 'drink' || kind === 'merchandise'
}

export type KitchenItemChanges = {
  name?: string
  description?: string
  item_kind?: KitchenItem['item_kind'] | null
  price?: number | null
  currency_code?: string | null
}

export function projectItem(id: string, fields: Record<string, unknown>, kitchenCurrency?: unknown): KitchenItem {
  const url = typeof fields.image === 'string' ? URL.parse(fields.image) : null
  const safeImage = url?.protocol === 'https:' && !url.username && !url.password
  return {
    id,
    name: typeof fields.name === 'string' ? fields.name.trim() : '',
    description: typeof fields.description === 'string' ? fields.description.trim() : undefined,
    item_kind: isKitchenItemKind(fields.item_kind) ? fields.item_kind : undefined,
    image: safeImage ? url.href : '',
    price: isItemPrice(fields.price) ? fields.price : undefined,
    currency_code: isCurrency(fields.currency_code)
      ? fields.currency_code
      : isCurrency(kitchenCurrency) ? kitchenCurrency : undefined,
  }
}
