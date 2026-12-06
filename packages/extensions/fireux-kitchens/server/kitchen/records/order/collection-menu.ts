// packages/extensions/fireux-kitchens/server/kitchen/records/order/collection-menu.ts
import type { Firestore } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import { isItemPrice } from 'fireux-core/item'
import { createError } from 'h3'
import { collectionReference, readCollectionSettings } from '../service/collection'
import { isNativeMenu } from '../../../menu/manage'

export function requireCollectionMenu(
  kitchen: Record<string, unknown> | undefined,
  offering: Record<string, unknown> | undefined,
  menuId: string,
  menu: unknown,
) {
  const settings = readCollectionSettings(offering)
  if (!kitchen || !settings?.enabled || !settings.menuIds.includes(menuId) ||
    !isNativeMenu(menu) || !menu.visible) {
    throw createError({ statusCode: 404, statusMessage: 'This Menu is unavailable for Collection.' })
  }
  return menu
}

export function eligibleKitchenItem(data: Record<string, unknown> | undefined, kitchenId: string) {
  return Boolean(data && (data.kitchen_id == null || data.kitchen_id === kitchenId) &&
    data.available !== false && data.status !== 'archived')
}

export async function readCollectionMenu(db: Firestore, kitchenId: string, menuId: string) {
  const kitchen = db.collection('kitchens').doc(kitchenId)
  const [root, offering, document] = await db.getAll(
    kitchen, collectionReference(kitchen), kitchen.collection('menus').doc(menuId),
  )
  const menu = requireCollectionMenu(root?.data(), offering?.data(), menuId, document?.data())
  const currency = root?.get('currency')
  const placements = menu.items.flatMap(item =>
    isItemPrice(item.price) && typeof item.name === 'string' && item.name.trim() && typeof item.item_id === 'string' && isFirestoreDocumentId(item.item_id)
      ? [{ id: item.item_id, name: item.name, description: item.description, price: item.price }]
      : [],
  )
  const snapshots = placements.length
    ? await db.getAll(...placements.map(item => kitchen.collection('items').doc(item.id)))
    : []
  const eligible = new Set(snapshots.filter(item => eligibleKitchenItem(item.data(), kitchenId)).map(item => item.id))
  return {
    name: menu.name,
    currency: isCurrency(currency) ? currency : undefined,
    items: placements.filter(item => eligible.has(item.id)),
  }
}
