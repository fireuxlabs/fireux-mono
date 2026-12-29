// packages/core/fireux-core/server/utils/entity-access.ts
import type { Transaction } from 'firebase-admin/firestore'
import { createError, getRouterParam, setResponseHeader, type H3Event } from 'h3'

type Action = 'list' | 'read' | 'edit' | 'create' | 'delete' | 'author'
type AllowedIds = (transaction?: Transaction) => Promise<string[]>

// Only server middleware can supply admission. Never infer access from a valid login.
export async function requireEntityAccess(event: H3Event, type: string, action: Action) {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const authorize: (uid: string, type: string, action: Action) => AllowedIds = event.context.authorizeEntity
  if (typeof authorize !== 'function') throw createError({ statusCode: 403 })
  const { uid, signInProvider } = await requireFirebaseUser(event)
  return { ids: authorize(uid, type, action), signInProvider }
}

export async function requireEntityDocument(
  event: H3Event, type: string, collection: string, action: 'read' | 'edit' | 'delete',
) {
  const access = await requireEntityAccess(event, type, action)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  const reference = useFirestoreServer(event).collection(collection).doc(id)
  async function check(transaction?: Transaction) {
    if (!(await access.ids(transaction)).includes(reference.id)) throw createError({ statusCode: 404 })
  }
  return { reference, signInProvider: access.signInProvider, check }
}
