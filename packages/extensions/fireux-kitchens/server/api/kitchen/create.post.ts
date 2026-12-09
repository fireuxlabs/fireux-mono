import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { createKitchen } from '../../../entities/Kitchen/server/create'
import { hasMiseboxKitchenWorkspace } from '../../../entities/Kitchen/server/read-scope'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  if (!hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Kitchen creation is unavailable for this App' })
  }

  const { uid, signInProvider } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }
  const kitchen = await createKitchen(db, uid, await readBody(event))
  setResponseStatus(event, 201)
  return kitchen
})
