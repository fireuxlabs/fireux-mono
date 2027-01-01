// packages/extensions/fireux-projects/server/api/project/index.post.ts
import { createError, defineEventHandler, getQuery, readBody, sendNoContent, setResponseHeader, setResponseStatus } from 'h3'
import { prepareEntityAttachment } from 'fireux-core/server/app-user/create'
import { createProject } from '../../../entities/Project/server/create'
import type { ProjectCreate } from '../../../entities/Project/shared/project.model'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { intent } = getQuery(event)
  if (intent !== undefined && intent !== 'additional') throw createError({ statusCode: 400 })
  if (intent === 'additional') requireFirebaseEmulators(event)
  const { uid } = await requireFirebaseUser(event)
  const input = await readBody<ProjectCreate>(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    const { initial, additional } = await prepareEntityAttachment(event, uid, 'project', transaction)
    if (intent === 'additional' && !additional) throw createError({ statusCode: 403 })
    const attach = intent === 'additional' ? additional : initial
    if (!attach) return
    const project = createProject(db, transaction, input)
    attach(project.id)
    return project
  })
  if (!saved) return sendNoContent(event)
  setResponseStatus(event, 201)
  return saved
})
