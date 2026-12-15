// packages/extensions/fireux-kitchens/entities/Menu/server/read.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { isItemPrice } from 'fireux-core/item'
import { menuOrder } from '../shared/defaults'
import { createError } from 'h3'
import type { Menu, MenuPlacement } from './menu.model'

export function projectMenu(id: string, fields: Record<string, unknown> | undefined): (Menu & { id: string }) | null {
  if (!fields || typeof fields.name !== 'string' || !fields.name.trim() ||
    typeof fields.description !== 'string' || !Array.isArray(fields.items)) return null

  const items: MenuPlacement[] = []
  for (const placement of fields.items) {
    if (!placement || typeof placement !== 'object' || !isFirestoreDocumentId(placement.item_id)) return null
    items.push({
      item_id: placement.item_id,
      ...(isItemPrice(placement.price) && { price: placement.price }),
    })
  }

  return { id, name: fields.name, description: fields.description, items, public_menu_enabled: fields.public_menu_enabled === true }
}

export async function readMenuCollection(kitchen: DocumentReference) {
  const { docs } = await kitchen.collection('menus').get()
  return docs.flatMap((snapshot) => {
    const menu = projectMenu(snapshot.id, snapshot.data())
    return menu ? [{ id: menu.id, name: menu.name, description: menu.description, itemCount: menu.items.length, published: menu.public_menu_enabled }] : []
  }).sort((a, b) => menuOrder(a.id) - menuOrder(b.id))
}

export async function readMenuDetail(kitchen: DocumentReference, id: string) {
  const snapshot = await kitchen.collection('menus').doc(id).get()
  const menu = projectMenu(id, snapshot.data())
  if (!menu) throw createError({ statusCode: 404, statusMessage: 'Menu not found.' })
  return menu
}
