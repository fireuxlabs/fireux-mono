// packages/extensions/fireux-marketplace/server/api/shop/[id].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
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

  const { marketplace } = useRuntimeConfig(event).public.fireux as { marketplace?: { enabled?: boolean } }
  if (marketplace?.enabled === false) throw createError({ statusCode: 404 })

  return db.runTransaction(async transaction => {
    const { app, member } = await readAppParticipation(event, uid, transaction)
    const role = member?.get('role')
    if (role !== 'admin' && role !== 'dev') {
      throw createError({ statusCode: 403, statusMessage: 'Current App administrator access is required.' })
    }
    return updateShop(db, transaction, app.id, id, input)
  })
})
