// packages/extensions/fireux-kitchens/entities/Menu/server/public.ts
import { customerRows } from '../shared/sections'
import type { Menu } from '../shared/menu.model'
import type {
  DocumentReference,
  QueryDocumentSnapshot,
  Firestore,
  Transaction,
} from 'firebase-admin/firestore'
import { createError } from 'h3'
import { projectKitchen } from '../../Kitchen/server/read'
import { projectMenu, readDefaultItems, effectivePlacements } from './read'

export async function readPublicMenu(
  db: Firestore,
  kitchenId: string,
  menuId: string
) {
  const kitchen = db.collection('kitchens').doc(kitchenId)
  const reference = kitchen.collection('menus').doc(menuId)
  const unavailable = () =>
    createError({ statusCode: 404, statusMessage: 'Menu unavailable' })

  return db.runTransaction(
    async (transaction) => {
      const [root, document] = await transaction.getAll(kitchen, reference)
      if (!root || !document) throw unavailable()
      const venue = projectKitchen(root)
      const menu = projectMenu(menuId, document.data())
      if (!venue || !menu?.public_menu_enabled)
        throw unavailable()

      const matches = await readDefaultItems(kitchen, menuId, transaction)
      if (matches) menu.items = effectivePlacements(menu.items, matches)
      else if (!menu.items.length) throw unavailable()

      const items = await readCustomerItems(
        transaction,
        kitchen,
        menu,
        venue.currency,
        matches
      )
      if (!items) throw unavailable()
      return {
        kitchen: venue.name,
        currency: venue.currency,
        name: menu.name,
        description: menu.description,
        ...(menu.theme && { theme: menu.theme }),
        items: customerRows(menu, items),
      }
    },
    { readOnly: true }
  )
}

export async function readCustomerItems(
  transaction: Transaction,
  kitchen: DocumentReference,
  menu: Menu,
  currency?: string,
  matches?: Map<string, QueryDocumentSnapshot>
) {
  const snapshots = matches
    ? menu.items.map(row => matches.get(row.item_id)!)
    : await transaction.getAll(...menu.items.map(row => kitchen.collection('items').doc(row.item_id)))
  const items = []
  for (const [index, snapshot] of snapshots.entries()) {
    const item = snapshot.data()
    const price = menu.items[index]!.price
    if (
      !item ||
      typeof item.name !== 'string' ||
      !item.name.trim() ||
      (item.kitchen_id != null && item.kitchen_id !== kitchen.id) ||
      (price !== undefined && !currency)
    )
      return null
    items.push({
      name: item.name,
      description: typeof item.description === 'string' ? item.description : '',
      price,
    })
  }
  return items
}
