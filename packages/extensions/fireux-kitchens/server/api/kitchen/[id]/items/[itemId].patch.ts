// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/items/[itemId].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { updateItem } from '../../../../../entities/Item/server/update'
import { readItemDetail } from '../../../../../entities/Item/server/read'
import { saveItemPhoto } from '../../../../../entities/Item/server/photo'
import type { ItemPhoto, ItemUpdate } from '../../../../../entities/Item/shared/item.model'
import type { Transaction } from 'firebase-admin/firestore'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  const itemId = getRouterParam(event, 'itemId', { decode: true })
  if (!isFirestoreDocumentId(id) || !isFirestoreDocumentId(itemId)) throw createError({ statusCode: 404 })
  const input = await readBody<ItemUpdate>(event)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw createError({ statusCode: 400 })
  const db = useFirestoreServer(event)
  const kitchen = db.collection('kitchens').doc(id)

  async function authorize(transaction: Transaction) {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === 'kitchen' && ref.id === id)) throw createError({ statusCode: 404 })
  }
  const commit = (image?: ItemPhoto | null) => db.runTransaction(async transaction => {
    await authorize(transaction)
    return updateItem(kitchen, transaction, itemId, input, image)
  }, { maxAttempts: 1 })
  if (input.photo === undefined) return commit()
  const current = await db.runTransaction(async transaction => {
    await authorize(transaction)
    return readItemDetail(kitchen, transaction, itemId)
  }, { readOnly: true })
  return saveItemPhoto(event, kitchen.collection('items').doc(itemId), current, input.photo, commit)
})
