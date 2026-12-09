// packages/extensions/fireux-kitchens/entities/Kitchen/records/Order/server/collection-menu.ts
import type { Firestore } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import { isItemPrice } from 'fireux-core/item'
import { createError } from 'h3'
import { readEligibleKitchenItemIds } from '../../Item/server/read'
import { collectionReference, readCollectionSettings } from '../../Service/server/collection'
import { isNativeMenu } from '../../../../Menu/server/manage'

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

export async function readCollectionMenu(db: Firestore, kitchenId: string, menuId: string) {
  const kitchen = db.collection('kitchens').doc(kitchenId)
  const [root, offering, document] = await db.getAll(
    kitchen, collectionReference(kitchen), kitchen.collection('menus').doc(menuId),
  )
  const menu = requireCollectionMenu(root?.data(), offering?.data(), menuId, document?.data())
  const currency = root?.get('currency')
  const placements = menu.items.flatMap(item =>
    item.status !== 'archived' && isItemPrice(item.price) && typeof item.name === 'string' && item.name.trim() && isFirestoreDocumentId(item.item_id)
      ? [{ id: item.item_id, name: item.name, description: item.description, price: item.price }]
      : [],
  )
  const eligible = await readEligibleKitchenItemIds(kitchen, placements.map(item => item.id))
  return {
    name: menu.name,
    currency: isCurrency(currency) ? currency : undefined,
    items: placements.filter(item => eligible.has(item.id)),
  }
}
