// packages/extensions/fireux-kitchens/server/kitchen/require-read.ts
import { createError, setResponseHeader, type H3Event } from 'h3'
import { readKitchenDetail } from './read'
import { readMiseboxKitchenIds, readMiseboxKitchens } from './misebox-inspection'
import { getDesignatedKitchenId } from './read-scope'

export async function requireKitchenRead(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, signInProvider } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }

  const id = requireDocumentId(event, 'Invalid kitchen ID')
  const designatedId = getDesignatedKitchenId(event)
  if (designatedId !== null && id !== designatedId) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }

  const kitchenIds = await readMiseboxKitchenIds(event, db, uid)
  const kitchen = kitchenIds === null
    ? await readKitchenDetail(db, uid, id)
    : kitchenIds.includes(id)
      ? (await readMiseboxKitchens(db, [id]))[0]
      : null

  if (!kitchen) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }
  return { db, kitchen, uid }
}
