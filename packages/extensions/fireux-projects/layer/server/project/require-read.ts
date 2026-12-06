// packages/extensions/fireux-projects/layer/server/project/require-read.ts
import { createError, setResponseHeader, type H3Event } from 'h3'
import { readProjectDetail } from './read'

export async function requireProjectRead(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, signInProvider } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }

  const id = requireDocumentId(event, 'Invalid project ID')
  const project = await readProjectDetail(db, uid, id)
  if (!project) {
    throw createError({ statusCode: 404, statusMessage: 'Project not found' })
  }
  return { db, project }
}
