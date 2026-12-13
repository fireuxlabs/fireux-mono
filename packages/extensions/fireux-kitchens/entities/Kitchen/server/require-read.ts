// packages/extensions/fireux-kitchens/entities/Kitchen/server/require-read.ts
import { getRouterParam, createError, setResponseHeader, type H3Event } from 'h3'
import { projectKitchen, readKitchen } from './read'
import { getDesignatedKitchenId, hasMiseboxKitchenWorkspace } from './read-scope'

export async function requireKitchenAccount(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, signInProvider } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  return { db, uid, signInProvider }
}

export async function requireKitchenTarget(event: H3Event) {
  const { db, uid, signInProvider } = await requireKitchenAccount(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid kitchen ID' })
  }
  const designatedId = getDesignatedKitchenId(event)
  if (designatedId !== null && id !== designatedId) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }

  const reference = db.collection('kitchens').doc(id)
  return { db, reference, uid, signInProvider }
}

export async function requireKitchenRead(event: H3Event) {
  const { db, reference, uid, signInProvider } = await requireKitchenTarget(event)
  const snapshot = await readKitchen(reference, uid)
  const kitchen = projectKitchen(snapshot)
  if (!kitchen) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })

  return { db, reference, kitchen, uid, signInProvider }
}

export async function requireKitchenWorkspace(event: H3Event) {
  if (!hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }
  return requireKitchenRead(event)
}
