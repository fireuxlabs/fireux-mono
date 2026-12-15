// packages/extensions/fireux-kitchens/entities/Menu/server/update.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readKitchen } from '../../Kitchen/server/read'
import { projectMenu } from './read'
import { identityChanges } from './update/identity'
import { placementChanges } from './update/placement'
import { publicationChanges } from './update/publication'

export async function updateMenu(kitchen: DocumentReference, uid: string, id: string, input: unknown, signInProvider?: string) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw createError({ statusCode: 400, statusMessage: 'Provide a Menu change.' })
  }
  const change = input as Record<string, unknown>
  const reference = kitchen.collection('menus').doc(id)

  return kitchen.firestore.runTransaction(async (transaction) => {
    const kitchenSnapshot = await readKitchen(kitchen, uid, transaction)
    const snapshot = await transaction.get(reference)
    const menu = projectMenu(id, snapshot.data())
    if (!menu) throw createError({ statusCode: 404, statusMessage: 'Menu not found.' })

    let changes
    if (change.action === 'edit') {
      changes = identityChanges(menu, change)
    } else if (change.action === 'publish' || change.action === 'withdraw') {
      changes = await publicationChanges(transaction, kitchenSnapshot, menu, change, signInProvider)
    } else {
      changes = await placementChanges(transaction, kitchenSnapshot, menu, snapshot, change)
      if (!changes) return menu
    }

    transaction.update(reference, changes)
    return projectMenu(id, { ...menu, ...changes })!
  })
}
