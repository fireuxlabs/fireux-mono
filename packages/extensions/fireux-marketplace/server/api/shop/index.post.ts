// packages/extensions/fireux-marketplace/server/api/shop/index.post.ts
import { defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { createShop } from '../../../entities/Shop/server/create'
import type { ShopCreate } from '../../../entities/Shop/shared/shop.model'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const input = await readBody<ShopCreate>(event)
  const db = useFirestoreServer(event)

  const saved = await createShop(event, db, uid, input)
  setResponseStatus(event, 201)
  return saved
})
