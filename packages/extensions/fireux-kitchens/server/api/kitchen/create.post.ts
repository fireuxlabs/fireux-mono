import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { createKitchen } from '../../kitchen/create'
import { isKitchenMenuWriteTarget } from '../../kitchen/digital-menu-access'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  if (!isKitchenMenuWriteTarget(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Kitchen creation is unavailable on this target' })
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
