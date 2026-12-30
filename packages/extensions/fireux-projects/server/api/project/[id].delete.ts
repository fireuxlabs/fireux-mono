// packages/extensions/fireux-projects/server/api/project/[id].delete.ts
import { createError, defineEventHandler, getRouterParam, sendNoContent, setResponseHeader } from 'h3'
import { prepareEntityDetachment } from 'fireux-core/server/app-user/delete'
import { deleteProject } from '../../../entities/Project/server/delete'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const db = useFirestoreServer(event)

  await db.runTransaction(async transaction => {
    const detach = await prepareEntityDetachment(event, uid, 'project', id, transaction)
    await deleteProject(db, transaction, id)
    detach()
  })
  return sendNoContent(event)
})
