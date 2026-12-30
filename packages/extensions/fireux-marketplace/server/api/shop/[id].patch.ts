// packages/extensions/fireux-marketplace/server/api/shop/[id].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { updateShop } from '../../../entities/Shop/server/update'
import type { ShopUpdate } from '../../../entities/Shop/shared/shop.model'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const input = await readBody<ShopUpdate>(event)
  const db = useFirestoreServer(event)

  return updateShop(event, db, uid, id, input)
})
