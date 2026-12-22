// packages/extensions/fireux-kitchens/entities/Menu/server/public.ts
import { customerRows, type CustomerMenu } from '../shared/sections'
import type { Menu } from '../shared/menu.model'
import type {
  DocumentReference,
  Transaction,
} from 'firebase-admin/firestore'
import { requireActiveApp } from 'fireux-core/server/app'
import { createError, type H3Event } from 'h3'
import { projectItem } from '../../Kitchen/records/Item/server/read'
import type { KitchenItem } from '../../Kitchen/records/Item/shared/item.model'
import { projectKitchen } from '../../Kitchen/server/read'
import { projectMenu } from './read'

export async function readPublicMenu(
  event: H3Event,
  kitchenId: string,
  menuId: string
) {
  const db = useFirestoreServer(event)
  const kitchen = db.collection('kitchens').doc(kitchenId)
  const reference = kitchen.collection('menus').doc(menuId)
  const unavailable = () =>
    createError({ statusCode: 404, statusMessage: 'Menu unavailable' })

  return db.runTransaction(
    async (transaction) => {
      await requireActiveApp(event, transaction)
      const [root, document] = await transaction.getAll(kitchen, reference)
      if (!root || !document) throw unavailable()
      const venue = projectKitchen(root)
      const menu = projectMenu(menuId, document.data())
      if (!venue || !menu?.published || !menu.items.length) throw unavailable()

      const items = await readCustomerItems(
        transaction,
        kitchen,
        menu,
        venue.identity.currency
      )
      if (!items) throw unavailable()
      return {
        kitchen: venue.name,
        currency: venue.identity.currency,
        name: menu.name,
        description: menu.description,
        ...(menu.theme && { theme: menu.theme }),
        items,
      } satisfies CustomerMenu
    },
    { readOnly: true }
  )
}

export async function readCustomerItems(
  transaction: Transaction,
  kitchen: DocumentReference,
  menu: Menu,
  currency?: string,
) {
  const sources = new Map<string, KitchenItem>()
  const ids = new Set(menu.items.map(row => row.item_id))
  const docs = await transaction.getAll(
    ...Array.from(ids, id => kitchen.collection('items').doc(id)),
    { fieldMask: ['name', 'description', 'available', 'kitchen_id'] },
  )
  for (const doc of docs) {
    const fields = doc.data()
    if (fields?.kitchen_id != null && fields.kitchen_id !== kitchen.id) return null
    const item = projectItem(doc.id, fields)
    if (!item) return null
    sources.set(doc.id, item)
  }
  return customerRows(menu, id => sources.get(id), currency)
}
