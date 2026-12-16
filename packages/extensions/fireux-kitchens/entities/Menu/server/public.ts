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
import { projectItem } from '../../Kitchen/records/Item/server/read'
import { projectKitchen } from '../../Kitchen/server/read'
import { projectMenu, readDefaultItems, effectiveOfferings } from './read'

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
      if (matches) menu.items = effectiveOfferings(menu.items, matches.keys())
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
        items,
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
  const sources = new Map<string, ReturnType<typeof projectItem>>()
  const ids = new Set(menu.items.map(row => row.item_id))
  const docs = matches?.values() ?? await transaction.getAll(
    ...Array.from(ids, id => kitchen.collection('items').doc(id)),
  )
  for (const doc of docs) {
    const data = doc.data()
    if (!data || (data.kitchen_id != null && data.kitchen_id !== kitchen.id)) return null
    sources.set(doc.id, projectItem(doc.id, data))
  }
  return customerRows(menu, id => sources.get(id), currency)
}
