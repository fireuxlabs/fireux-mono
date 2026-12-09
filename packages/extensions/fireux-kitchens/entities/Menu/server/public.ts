// packages/extensions/fireux-kitchens/entities/Menu/server/public.ts
import type { Firestore } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import { createError } from 'h3'
import { readEligibleKitchenItemIds } from '../../Kitchen/records/Item/server/read'
import { projectItem } from '../../Kitchen/records/Item/shared/item.model'
import { isNativeMenu } from './manage'

export async function readPublicMenu(db: Firestore, kitchenId: string, menuId: string) {
  const kitchen = db.collection('kitchens').doc(kitchenId)
  const [menuSnapshot, kitchenSnapshot] = await db.getAll(kitchen.collection('menus').doc(menuId), kitchen)
  const menu = menuSnapshot?.data()
  if (!kitchenSnapshot?.exists || !isNativeMenu(menu) || !menu.visible) {
    throw createError({ statusCode: 404, statusMessage: 'Menu unavailable' })
  }

  const currency = kitchenSnapshot.get('currency')
  const placements = menu.items.filter(item => item.status !== 'archived' && isFirestoreDocumentId(item.item_id))
  const eligible = await readEligibleKitchenItemIds(kitchen, placements.map(item => item.item_id))
  return {
    name: menu.name,
    description: menu.description,
    currency: isCurrency(currency) ? currency : undefined,
    items: placements.filter(item => eligible.has(item.item_id)).map((placement) => {
      const { id, name, description, image, price } = projectItem(placement.item_id, placement)
      return { id, name, description, image, price }
    }),
  }
}
