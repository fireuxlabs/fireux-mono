import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readKitchenCollection } from '../../kitchen/read'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, db, signInProvider } = await requireFirebaseUser(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }

  return readKitchenCollection(db, uid)
})
