// packages/extensions/fireux-tasks/server/api/workspace/[type]/[id]/tasks/index.post.ts
import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { createTask } from '../../../../../../entities/Task/server/create'
import type { TaskCreate } from '../../../../../../entities/Task/shared/task.model'
import { taskParent } from '../../../../../parent'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const input = await readBody<TaskCreate>(event)
  const db = useFirestoreServer(event)
  const { type, parent } = taskParent(event, db)

  const saved = await db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === type && ref.id === parent.id)) throw createError({ statusCode: 404 })
    return createTask(parent, transaction, input)
  })
  setResponseStatus(event, 201)
  return saved
})
