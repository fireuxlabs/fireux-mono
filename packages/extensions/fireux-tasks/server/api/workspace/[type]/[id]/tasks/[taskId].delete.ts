// packages/extensions/fireux-tasks/server/api/workspace/[type]/[id]/tasks/[taskId].delete.ts
import { createError, defineEventHandler, getRouterParam, sendNoContent, setResponseHeader } from 'h3'
import { prepareEntityDetachment } from 'fireux-core/server/app-user/delete'
import { deleteTask } from '../../../../../../entities/Task/server/delete'
import { taskParent } from '../../../../../parent'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const taskId = getRouterParam(event, 'taskId', { decode: true })
  if (!isFirestoreDocumentId(taskId)) throw createError({ statusCode: 404 })
  const db = useFirestoreServer(event)
  const { type, parent } = taskParent(event, db)

  await db.runTransaction(async transaction => {
    // Check sole participation only. The parent stays attached.
    await prepareEntityDetachment(event, uid, type, parent.id, transaction)
    await deleteTask(parent, transaction, taskId)
  })
  return sendNoContent(event)
})
