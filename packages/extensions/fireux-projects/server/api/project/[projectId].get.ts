// packages/extensions/fireux-projects/server/api/project/[projectId].get.ts
import { getRouterParam, createError, setResponseHeader, defineEventHandler } from 'h3'
import { readProjectDetail } from '../../../entities/Project/server/read'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)

  const id = getRouterParam(event, 'projectId', { decode: true })
  if (!isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid project ID' })
  }
  const project = await readProjectDetail(db, uid, id)
  if (!project) {
    throw createError({ statusCode: 404, statusMessage: 'Project not found' })
  }
  return project
})
