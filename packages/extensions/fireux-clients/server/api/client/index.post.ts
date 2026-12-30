// packages/extensions/fireux-clients/server/api/client/index.post.ts
import { createError, defineEventHandler, getQuery, readBody, sendNoContent, setResponseHeader, setResponseStatus } from 'h3'
import { prepareEntityAttachment } from 'fireux-core/server/app-user/create'
import { createClient } from '../../../entities/Client/server/create'
import type { ClientCreate } from '../../../entities/Client/shared/client.model'

export const postClient = defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const { intent } = getQuery(event)
  if (intent !== undefined) throw createError({ statusCode: 400 })
  const input = await readBody<ClientCreate>(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    const { initial: attach } = await prepareEntityAttachment(event, uid, 'client', transaction)
    if (!attach) return
    const client = createClient(db, transaction, input)
    attach(client.id)
    return client
  })
  if (!saved) return sendNoContent(event)
  setResponseStatus(event, 201)
  return saved
})

// Keep Nitro closed until the configured database protects App and AppUser references.
export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
