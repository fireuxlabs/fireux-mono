import { createError, getRouterParam, setResponseHeader, type H3Event } from 'h3'
import { readKitchenDetail, readMiseboxKitchenIds, readMiseboxKitchens } from './read'
import { getDesignatedKitchenId } from './read-scope'

export async function requireKitchenRead(event: H3Event) {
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

  const designatedId = getDesignatedKitchenId(event)
  if (designatedId !== null && id !== designatedId) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }

  const kitchenIds = await readMiseboxKitchenIds(event, db, uid)
  const kitchen = kitchenIds === null
    ? await readKitchenDetail(db, uid, id)
    : kitchenIds.includes(id) ? (await readMiseboxKitchens(db, [id]))[0] : null
  if (!kitchen) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }
  return { kitchen, db }
}
