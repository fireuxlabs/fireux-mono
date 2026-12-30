// packages/extensions/fireux-kitchens/server/api/kitchen/[id].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { updateKitchen } from '../../../entities/Kitchen/server/update'
import type { KitchenRead, KitchenUpdate } from '../../../entities/Kitchen/shared/kitchen.model'

export const patchKitchen = defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const input = await readBody<KitchenUpdate>(event)
  const db = useFirestoreServer(event)

  return db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === 'kitchen' && ref.id === id)) throw createError({ statusCode: 404 })
    return updateKitchen(db, transaction, id, input)
  })
})

// Keep Nitro closed until the configured database protects App and AppUser references.
export default defineEventHandler(async (): Promise<KitchenRead> => {
  throw createError({ statusCode: 503 })
})
