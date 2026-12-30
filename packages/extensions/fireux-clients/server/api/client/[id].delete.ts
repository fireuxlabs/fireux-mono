// packages/extensions/fireux-clients/server/api/client/[id].delete.ts
import { createError, defineEventHandler, getRouterParam, sendNoContent, setResponseHeader } from 'h3'
import { prepareEntityDetachment } from 'fireux-core/server/app-user/delete'
import { deleteClient } from '../../../entities/Client/server/delete'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const db = useFirestoreServer(event)

  await db.runTransaction(async transaction => {
    const detach = await prepareEntityDetachment(event, uid, 'client', id, transaction)
    await deleteClient(db, transaction, id)
    detach()
  })
  return sendNoContent(event)
})
