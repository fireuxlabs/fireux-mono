// packages/extensions/fireux-properties/server/api/property/[id].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { updateProperty } from '../../../entities/Property/server/update'
import type { PropertyRead, PropertyUpdate } from '../../../entities/Property/shared/property.model'

export const patchProperty = defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const input = await readBody<PropertyUpdate>(event)
  const db = useFirestoreServer(event)

  return db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === 'property' && ref.id === id)) throw createError({ statusCode: 404 })
    return updateProperty(db, transaction, id, input)
  })
})

// Keep Nitro closed until the configured database protects App and AppUser references.
export default defineEventHandler(async (): Promise<PropertyRead> => {
  throw createError({ statusCode: 503 })
})
