import { createError, defineEventHandler, getRouterParam, setResponseHeader } from 'h3'
import { readProjectDetail } from '../../../project/read'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, db, signInProvider } = await requireFirebaseUser(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }

  let id = ''
  try {
    id = decodeURIComponent(getRouterParam(event, 'id') ?? '')
  } catch {
    throw createError({ statusCode: 400, statusMessage: 'Invalid project ID' })
  }
  if (id !== id.trim() || !isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid project ID' })
  }

  const project = await readProjectDetail(db, uid, id)
  if (!project) {
    throw createError({ statusCode: 404, statusMessage: 'Project not found' })
  }
  return project
})
