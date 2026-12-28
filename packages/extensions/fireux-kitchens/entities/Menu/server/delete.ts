// packages/extensions/fireux-kitchens/entities/Menu/server/delete.ts
import { createError, getRouterParam, sendNoContent, type H3Event } from 'h3'
import { readScopedMenu } from './read'
import { requireKitchenWorkspace } from '../../Kitchen/server/read'

export async function deleteMenu(event: H3Event) {
  if (!isEntityEmulator(event)) throw createError({ statusCode: 403 })
  const scope = await requireKitchenWorkspace(event)
  const id = getRouterParam(event, 'menuId', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  await scope.collection.firestore.runTransaction(async transaction => {
    const { snapshot: doc } = await readScopedMenu(scope, id, transaction)
    const items = doc.get('items')
    const sections = doc.get('sections') ?? []
    if (doc.get('published') !== false || !Array.isArray(items) || items.length || !Array.isArray(sections) || sections.length) {
      throw createError({ statusCode: 409, statusMessage: 'Menu is in use.' })
    }
    transaction.delete(doc.ref)
  })
  return sendNoContent(event)
}
