// packages/extensions/fireux-kitchens/server/menu/public.ts
import type { Firestore } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import { createError } from 'h3'
import { projectItem } from '../../shared/Kitchen/records/Item/item.model'
import { isNativeMenu } from './manage'

export async function readPublicMenu(db: Firestore, kitchenId: string, menuId: string) {
  const kitchen = db.collection('kitchens').doc(kitchenId)
  const [menuSnapshot, kitchenSnapshot] = await db.getAll(kitchen.collection('menus').doc(menuId), kitchen)
  const menu = menuSnapshot?.data()
  if (!kitchenSnapshot?.exists || !isNativeMenu(menu) || !menu.visible) {
    throw createError({ statusCode: 404, statusMessage: 'Menu unavailable' })
  }

  const currency = kitchenSnapshot.get('currency')
  return {
    name: menu.name,
    description: menu.description,
    currency: isCurrency(currency) ? currency : undefined,
    items: menu.items.map((placement) => {
      const { id, name, description, image, price } = projectItem(placement.item_id, placement)
      return { id, name, description, image, price }
    }),
  }
}
