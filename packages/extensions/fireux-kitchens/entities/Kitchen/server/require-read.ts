// packages/extensions/fireux-kitchens/entities/Kitchen/server/require-read.ts
import { getRouterParam, createError, setResponseHeader, type H3Event } from 'h3'
import { projectKitchen } from './read'
import { kitchenAuthority, readKitchenAccess } from './access'
import { getDesignatedKitchenId, hasMiseboxKitchenWorkspace } from './read-scope'

export async function requireKitchenAccount(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, signInProvider } = await requireFirebaseUser(event)
  if (signInProvider === 'anonymous' && !hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }
  const appId = useRuntimeConfig(event).public.fireux?.appId
  if (!isFirestoreDocumentId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'Invalid Kitchen App scope' })
  }
  const db = useFirestoreServer(event)
  return { db, access: await readKitchenAccess(db, uid, appId) }
}

export async function requireKitchenRead(event: H3Event) {
  const { db, access } = await requireKitchenAccount(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid kitchen ID' })
  }
  const unavailable = () => createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  const designatedId = getDesignatedKitchenId(event)
  if (!access.active || (designatedId !== null && id !== designatedId)) throw unavailable()

  const reference = db.collection('kitchens').doc(id)
  const snapshot = await reference.get()
  const data = snapshot.data()
  if (!data) throw unavailable()
  const authority = kitchenAuthority(id, data, access)
  const kitchen = authority.read ? projectKitchen(snapshot) : null
  if (!kitchen) throw unavailable()

  return { db, reference, kitchen, uid: access.uid, manager: authority.manager && hasMiseboxKitchenWorkspace(event) }
}

export async function requireManagedKitchen(event: H3Event) {
  const { reference, uid, manager } = await requireKitchenRead(event)
  if (!manager) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  return { reference, uid }
}
