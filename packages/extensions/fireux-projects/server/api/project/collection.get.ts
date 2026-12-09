import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readProjectCollection } from '../../../entities/Project/server/read'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, signInProvider } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }

  return readProjectCollection(db, uid)
})
