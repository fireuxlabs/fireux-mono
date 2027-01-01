// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { readItemDetail } from '../../../../../entities/Item/server/read'
import { readPortrait } from '../../../../../entities/Item/server/photo'
import { readItemMenus } from '../../../../../entities/Menu/server/read'

export default defineEventHandler(async event => {
  const { db } = useFirestoreRead(event)
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  const itemId = getRouterParam(event, 'itemId', { decode: true })
  if (!isFirestoreDocumentId(id) || !isFirestoreDocumentId(itemId)) throw createError({ statusCode: 404 })
  const kitchen = db.collection('kitchens').doc(id)

  const result = await db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === 'kitchen' && ref.id === id)) throw createError({ statusCode: 404 })
    const item = await readItemDetail(kitchen, transaction, itemId)
    const appearsOn = await readItemMenus(kitchen, transaction, item.id)
    return { ...item, appearsOn }
  }, { readOnly: true })
  if (result.imageRevision) {
    result.image = await readPortrait(event, kitchen.collection('items').doc(itemId), result.imageRevision)
      .catch(() => result.image)
  }
  return result
})
