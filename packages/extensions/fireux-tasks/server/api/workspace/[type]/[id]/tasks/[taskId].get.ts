// packages/extensions/fireux-tasks/server/api/workspace/[type]/[id]/tasks/[taskId].get.ts
import { createError, defineEventHandler, getRouterParam, setResponseHeaders } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { readTaskDetail } from '../../../../../../entities/Task/server/read'
import { taskParent } from '../../../../../parent'

export default defineEventHandler(async event => {
  setResponseHeaders(event, { 'Cache-Control': 'private, no-store', 'Cross-Origin-Resource-Policy': 'same-origin' })
  const { uid } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  const taskId = getRouterParam(event, 'taskId', { decode: true })
  if (!isFirestoreDocumentId(taskId)) throw createError({ statusCode: 404 })
  const { type, parent } = taskParent(event, db)

  return db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === type && ref.id === parent.id)) throw createError({ statusCode: 404 })
    return readTaskDetail(parent, transaction, taskId)
  }, { readOnly: true })
})
