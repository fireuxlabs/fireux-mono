// packages/extensions/fireux-kitchens/entities/Menu/server/update.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { projectKitchen, readKitchen } from '../../Kitchen/server/read'
import { menuDetail, projectMenu, readDefaultItems, effectiveOfferings } from './read'
import { sectionChanges } from './update/section'
import { identityChanges } from './update/identity'
import { offeringChanges } from './update/offering'
import { publicationChanges } from './update/publication'

export async function updateMenu(kitchen: DocumentReference, uid: string, id: string, input: unknown, signInProvider?: string) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw createError({ statusCode: 400, statusMessage: 'Provide a Menu change.' })
  }
  const change = input as Record<string, unknown>
  const reference = kitchen.collection('menus').doc(id)

  return kitchen.firestore.runTransaction(async (transaction) => {
    const kitchenSnapshot = await readKitchen(kitchen, uid, transaction)
    if (!projectKitchen(kitchenSnapshot)) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
    const snapshot = await transaction.get(reference)
    const menu = projectMenu(id, snapshot.data())
    if (!menu) throw createError({ statusCode: 404, statusMessage: 'Menu not found.' })

    const publication = change.action === 'publish' || change.action === 'withdraw'
    if (change.action === 'edit') {
      const changes = identityChanges(menu, change)
      transaction.update(reference, changes)
      return { id, name: menu.name, description: menu.description, ...changes }
    }

    const matches = change.action === 'withdraw' ? undefined : await readDefaultItems(kitchen, id, transaction)
    if (matches) menu.items = effectiveOfferings(menu.items, matches.keys())

    if (publication) {
      const changes = await publicationChanges(transaction, kitchenSnapshot, menu, change, signInProvider, matches)
      transaction.update(reference, changes)
      return { id, ...changes }
    }

    let changes
    if (typeof change.action === 'string' && ['createSection', 'renameSection', 'moveSection', 'removeSection'].includes(change.action)) {
      changes = sectionChanges(snapshot, change)
    } else {
      changes = await offeringChanges(transaction, kitchenSnapshot, menu, snapshot, change)
      if (!changes) return menuDetail(menu, matches)
    }

    const updated = projectMenu(id, { ...snapshot.data(), ...changes })
    if (!updated) throw createError({ statusCode: 409, statusMessage: 'Check the Menu offerings and sections.' })
    transaction.update(reference, changes)
    return menuDetail(updated, matches)
  })
}
