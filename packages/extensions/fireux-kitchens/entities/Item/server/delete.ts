// packages/extensions/fireux-kitchens/entities/Item/server/delete.ts
import { kitchenMenus } from '../../Menu/server/read'
import { createError, getRouterParam, sendNoContent, type H3Event } from 'h3'
import { readKitchenDetail, requireKitchenWorkspace } from '../../Kitchen/server/read'

export async function deleteItem(event: H3Event) {
  if (!isEntityEmulator(event)) throw createError({ statusCode: 403 })
  const scope = await requireKitchenWorkspace(event)
  const id = getRouterParam(event, 'itemId', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  await scope.collection.firestore.runTransaction(async transaction => {
    const { reference } = await readKitchenDetail(scope, transaction)
    const doc = await transaction.get(reference.collection('items').doc(id))
    if (!doc.exists || (doc.get('kitchen_id') != null && doc.get('kitchen_id') !== reference.id)) {
      throw createError({ statusCode: 404 })
    }
    const menus = await transaction.get(kitchenMenus(reference).select('items'))
    if (menus.docs.some(menu => {
      const items = menu.get('items')
      return !Array.isArray(items) || items.some(row => row?.item_id === id)
    })) {
      throw createError({ statusCode: 409, statusMessage: 'Item is in use.' })
    }
    transaction.delete(doc.ref)
  })
  return sendNoContent(event)
}
