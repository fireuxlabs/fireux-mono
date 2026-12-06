import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { createKitchen } from '../../kitchen/create'
import { isKitchenDevelopmentWriteTarget } from '../../kitchen/development-write'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  if (!isKitchenDevelopmentWriteTarget(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Kitchen creation requires the Misebox Kitchen development emulator' })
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
