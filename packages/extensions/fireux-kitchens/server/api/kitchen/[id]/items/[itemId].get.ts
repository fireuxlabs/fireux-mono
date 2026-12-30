// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId].get.ts
import { createError, defineEventHandler, getRouterParam, setResponseHeader } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { readItemDetail } from '../../../../../entities/Item/server/read'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  const itemId = getRouterParam(event, 'itemId', { decode: true })
  if (!isFirestoreDocumentId(id) || !isFirestoreDocumentId(itemId)) throw createError({ statusCode: 404 })
  const db = useFirestoreServer(event)
  const kitchen = db.collection('kitchens').doc(id)

  return db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === 'kitchen' && ref.id === id)) throw createError({ statusCode: 404 })
    return readItemDetail(kitchen, transaction, itemId)
  }, { readOnly: true })
})
