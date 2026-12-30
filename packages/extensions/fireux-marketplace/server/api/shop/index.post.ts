// packages/extensions/fireux-marketplace/server/api/shop/index.post.ts
import { GrpcStatus } from 'firebase-admin/firestore'
import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { createShop } from '../../../entities/Shop/server/create'
import type { ShopCreate } from '../../../entities/Shop/shared/shop.model'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const input = await readBody<ShopCreate>(event)
  const db = useFirestoreServer(event)

  const { marketplace } = useRuntimeConfig(event).public.fireux as { marketplace?: { enabled?: boolean } }
  if (marketplace?.enabled === false) throw createError({ statusCode: 404 })

  try {
    const saved = await db.runTransaction(async transaction => {
      const { app, member } = await readAppParticipation(event, uid, transaction)
      const role = member?.get('role')
      if (role !== 'admin' && role !== 'dev') {
        throw createError({ statusCode: 403, statusMessage: 'Current App administrator access is required.' })
      }
      return createShop(db, transaction, app.id, input)
    })
    setResponseStatus(event, 201)
    return saved
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === GrpcStatus.ALREADY_EXISTS) {
      throw createError({ statusCode: 409, statusMessage: 'Shop slug in use' })
    }
    throw error
  }
})
