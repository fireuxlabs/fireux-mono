// packages/extensions/fireux-tasks/server/api/workspace/[type]/[id]/tasks/[taskId].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { updateTask } from '../../../../../../entities/Task/server/update'
import type { TaskUpdate } from '../../../../../../entities/Task/shared/task.model'
import { taskParent } from '../../../../../parent'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const taskId = getRouterParam(event, 'taskId', { decode: true })
  if (!isFirestoreDocumentId(taskId)) throw createError({ statusCode: 404 })
  const input = await readBody<TaskUpdate>(event)
  const db = useFirestoreServer(event)
  const { type, parent } = taskParent(event, db)

  return db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === type && ref.id === parent.id)) throw createError({ statusCode: 404 })
    return updateTask(parent, transaction, taskId, input)
  })
})
