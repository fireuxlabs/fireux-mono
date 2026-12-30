// packages/extensions/fireux-clients/server/api/client/[id].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { updateClient } from '../../../entities/Client/server/update'
import type { ClientRead, ClientUpdate } from '../../../entities/Client/shared/client.model'

export const patchClient = defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const input = await readBody<ClientUpdate>(event)
  const db = useFirestoreServer(event)

  return db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === 'client' && ref.id === id)) throw createError({ statusCode: 404 })
    return updateClient(db, transaction, id, input)
  })
})

// Keep Nitro closed until the configured database protects App and AppUser references.
export default defineEventHandler(async (): Promise<ClientRead> => {
  throw createError({ statusCode: 503 })
})
