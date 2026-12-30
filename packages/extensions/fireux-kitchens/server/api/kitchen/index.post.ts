// packages/extensions/fireux-kitchens/server/api/kitchen/index.post.ts
import { createError, defineEventHandler, getQuery, readBody, sendNoContent, setResponseHeader, setResponseStatus } from 'h3'
import { prepareEntityAttachment } from 'fireux-core/server/app-user/create'
import { createKitchen } from '../../../entities/Kitchen/server/create'
import type { KitchenCreate } from '../../../entities/Kitchen/shared/kitchen.model'

export const postKitchen = defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const { intent } = getQuery(event)
  if (intent !== undefined) throw createError({ statusCode: 400 })
  const input = await readBody<KitchenCreate>(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    const { initial: attach } = await prepareEntityAttachment(event, uid, 'kitchen', transaction)
    if (!attach) return
    const kitchen = createKitchen(db, transaction, input)
    attach(kitchen.id)
    return kitchen
  })
  if (!saved) return sendNoContent(event)
  setResponseStatus(event, 201)
  return saved
})

// Keep Nitro closed until the configured database protects App and AppUser references.
export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
