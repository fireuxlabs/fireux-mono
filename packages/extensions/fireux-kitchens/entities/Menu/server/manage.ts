// packages/extensions/fireux-kitchens/entities/Menu/server/manage.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ItemCreate } from '../../Item/shared/item.model'
import { createItem } from '../../Item/server/create'
import { projectMenu, readMenuDraft } from './read'
import { assignItem, menuItemChanges } from './update/items'
import { sectionChanges } from './update/sections'

export async function manageMenu(kitchenRef: DocumentReference, transaction: Transaction, id: string, input: unknown) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw createError({ statusCode: 400, statusMessage: 'Provide a Menu change.' })
  }
  const change = input as Record<string, unknown>

  const { snapshot, menu, kitchen, currency } = await readMenuDraft(kitchenRef, id, transaction)
  const reference = snapshot.ref

  let changes
  if (change.action === 'createItem') {
    if (Object.keys(change).length !== 2) throw createError({ statusCode: 400 })
    const item = await createItem(kitchen, transaction, change.fields as ItemCreate)
    changes = assignItem(menu.items, item.id)
    if (!changes) throw createError({ statusCode: 409 })
  } else if (typeof change.action === 'string' && ['createSection', 'renameSection', 'moveSection', 'removeSection'].includes(change.action)) {
    changes = sectionChanges(snapshot, change)
  } else {
    changes = await menuItemChanges(transaction, kitchen, snapshot, change, currency)
    if (!changes) return menu
  }

  const updated = projectMenu(id, { ...snapshot.data(), ...changes })
  if (!updated) throw createError({ statusCode: 409, statusMessage: 'Check the offerings and sections.' })
  transaction.update(reference, changes, { lastUpdateTime: snapshot.updateTime })
  return updated
}
