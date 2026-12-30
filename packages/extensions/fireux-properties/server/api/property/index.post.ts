// packages/extensions/fireux-properties/server/api/property/index.post.ts
import { createError, defineEventHandler, getQuery, readBody, sendNoContent, setResponseHeader, setResponseStatus } from 'h3'
import { prepareEntityAttachment } from 'fireux-core/server/app-user/create'
import { createProperty } from '../../../entities/Property/server/create'
import type { PropertyCreate } from '../../../entities/Property/shared/property.model'

export const postProperty = defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const { intent } = getQuery(event)
  if (intent !== undefined) throw createError({ statusCode: 400 })
  const input = await readBody<PropertyCreate>(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    const { initial: attach } = await prepareEntityAttachment(event, uid, 'property', transaction)
    if (!attach) return
    const property = createProperty(db, transaction, input)
    attach(property.id)
    return property
  })
  if (!saved) return sendNoContent(event)
  setResponseStatus(event, 201)
  return saved
})

// Keep Nitro closed until the configured database protects App and AppUser references.
export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
