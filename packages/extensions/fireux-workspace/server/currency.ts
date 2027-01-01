// packages/extensions/fireux-workspace/server/currency.ts
import type { DocumentData, DocumentReference, DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { isCurrency } from 'fireux-core/currency'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'

export function storedCurrency({ identity, currency }: DocumentData): string | undefined {
  const nested = identity?.currency
  if ((identity !== undefined && identity?.constructor !== Object) ||
    (nested !== undefined && !isCurrency(nested)) || (currency !== undefined && !isCurrency(currency)) ||
    (nested !== undefined && currency !== undefined && nested !== currency)) {
    throw createError({ statusCode: 409, statusMessage: 'Check the existing currency before continuing.' })
  }
  return nested ?? currency
}

export function workspaceCurrency(
  type: string, collection: string, project: (doc: DocumentSnapshot) => unknown,
  beforeSet?: (ref: DocumentReference, transaction: Transaction) => Promise<void>,
) {
  return defineEventHandler(async event => {
    setResponseHeader(event, 'Cache-Control', 'private, no-store')
    const { uid } = await requireFirebaseUser(event)
    const id = getRouterParam(event, 'id', { decode: true })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const writing = event.method === 'POST'
    const input = writing ? await readBody<unknown>(event) : undefined
    const db = useFirestoreServer(event)
    const record = db.collection(collection).doc(id)

    return db.runTransaction(async transaction => {
      const { refs } = await readAppParticipation(event, uid, transaction)
      if (!refs.some(ref => ref.type === type && ref.id === id)) throw createError({ statusCode: 404 })
      const doc = await transaction.get(record)
      if (!doc.exists || !project(doc)) throw createError({ statusCode: 404 })
      const currency = storedCurrency(doc.data()!)
      if (!writing) return { currency: currency ?? null }
      if (!input || typeof input !== 'object' || !('currency' in input) ||
        Object.keys(input).length !== 1 || !isCurrency(input.currency)) {
        throw createError({ statusCode: 400, statusMessage: 'Choose a valid currency.' })
      }
      if (currency === input.currency) return { currency }
      if (currency) throw createError({ statusCode: 409, statusMessage: 'Currency has already been set.' })
      await beforeSet?.(record, transaction)
      transaction.update(record, { 'identity.currency': input.currency })
      return { currency: input.currency }
    }, { readOnly: !writing })
  })
}
