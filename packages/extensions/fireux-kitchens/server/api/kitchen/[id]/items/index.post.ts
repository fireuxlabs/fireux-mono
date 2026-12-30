// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/index.post.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { createItem } from '../../../../../entities/Item/server/create'
import type { ItemCreate } from '../../../../../entities/Item/shared/item.model'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const input = await readBody<ItemCreate>(event)
  const db = useFirestoreServer(event)
  const kitchen = db.collection('kitchens').doc(id)

  const saved = await db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === 'kitchen' && ref.id === id)) throw createError({ statusCode: 404 })
    return createItem(kitchen, transaction, input)
  })
  setResponseStatus(event, 201)
  return saved
})
