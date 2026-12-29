// packages/core/fireux-core/server/utils/entity-access.ts
import type { Transaction } from 'firebase-admin/firestore'
import { createError, getRouterParam, setResponseHeader, type H3Event } from 'h3'

type Action = 'list' | 'read' | 'edit' | 'delete' | 'author'
type AllowedIds = (transaction?: Transaction) => Promise<string[]>

type Creation = { input: unknown; attach?: (id: string) => void }
type PrepareCreation = (transaction: Transaction, input: unknown) => Promise<Creation | undefined>

// Only server middleware can supply admission. Never infer access from a valid login.
export function requireEntityAccess(event: H3Event, type: string, action: 'create'): Promise<{ prepare: PrepareCreation }>
export function requireEntityAccess(event: H3Event, type: string, action: Action): Promise<{ ids: AllowedIds; signInProvider: string }>
export async function requireEntityAccess(event: H3Event, type: string, action: Action | 'create') {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const authorize = event.context.authorizeEntity
  if (typeof authorize !== 'function') throw createError({ statusCode: 403 })
  const { uid, signInProvider } = await requireFirebaseUser(event)
  const grant = authorize(uid, type, action)
  if (action === 'create') return { prepare: grant }
  return { ids: grant, signInProvider }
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
