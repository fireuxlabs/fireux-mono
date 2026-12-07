// packages/extensions/fireux-kitchens/server/kitchen/require-read.ts
import { getRouterParam, createError, setResponseHeader, type H3Event } from 'h3'
import { readKitchenDetail } from './read'
import { readLegacyMiseboxKitchenIds, readLegacyMiseboxKitchens } from './legacy-misebox-kitchens'
import { getDesignatedKitchenId, hasMiseboxKitchenWorkspace } from './read-scope'

export async function requireKitchenRead(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, signInProvider } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }

  const id = getRouterParam(event, 'id', { decode: true })
  if (!id || id !== id.trim() || !isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid kitchen ID' })
  }
  const designatedId = getDesignatedKitchenId(event)
  if (designatedId !== null && id !== designatedId) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }

  const owned = await readKitchenDetail(db, uid, id)
  if (owned) return { db, kitchen: owned, uid, owned: true }

  const kitchenIds = await readLegacyMiseboxKitchenIds(event, db, uid)
  const kitchen = kitchenIds.includes(id) ? (await readLegacyMiseboxKitchens(db, [id]))[0] : null
  if (!kitchen) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }
  return { db, kitchen, uid, owned: false }
}

export async function requireOwnedKitchen(event: H3Event) {
  const { db, kitchen, uid, owned } = await requireKitchenRead(event)
  if (!owned || !hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }
  return { reference: db.collection('kitchens').doc(kitchen.id), uid }
}
