// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { updateItem } from '../../../../../entities/Item/server/update'
import type { ItemUpdate } from '../../../../../entities/Item/shared/item.model'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  const itemId = getRouterParam(event, 'itemId', { decode: true })
  if (!isFirestoreDocumentId(id) || !isFirestoreDocumentId(itemId)) throw createError({ statusCode: 404 })
  const input = await readBody<ItemUpdate>(event)
  const db = useFirestoreServer(event)
  const kitchen = db.collection('kitchens').doc(id)

  return db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === 'kitchen' && ref.id === id)) throw createError({ statusCode: 404 })
    return updateItem(kitchen, transaction, itemId, input)
  }, { maxAttempts: 1 })
})
