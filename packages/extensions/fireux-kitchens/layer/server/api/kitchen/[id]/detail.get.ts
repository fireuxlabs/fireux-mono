import { createError, defineEventHandler, getRouterParam, setResponseHeader } from 'h3'
import { readKitchenDetail } from '../../../kitchen/read'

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
    throw createError({ statusCode: 400, statusMessage: 'Invalid kitchen ID' })
  }
  if (id !== id.trim() || !isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid kitchen ID' })
  }

  const kitchen = await readKitchenDetail(db, uid, id)
  if (!kitchen) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }
  return kitchen
})
