// packages/extensions/fireux-kitchens/entities/Kitchen/server/delete.ts
import { kitchenMenus } from '../../Menu/server/read'
import { createError, sendNoContent, type H3Event } from 'h3'
import { readKitchenDetail, requireKitchenWorkspace } from './read'

export async function deleteKitchen(event: H3Event) {
  if (!isEntityEmulator(event)) throw createError({ statusCode: 403 })
  const scope = await requireKitchenWorkspace(event)
  await scope.collection.firestore.runTransaction(async transaction => {
    const { reference } = await readKitchenDetail(scope, transaction)
    const [items, menus] = await Promise.all([
      transaction.get(reference.collection('items').limit(1)),
      transaction.get(kitchenMenus(reference).limit(1)),
    ])
    if (!items.empty || !menus.empty) throw createError({ statusCode: 409, statusMessage: 'Kitchen is in use.' })
    transaction.delete(reference)
  })
  return sendNoContent(event)
}
