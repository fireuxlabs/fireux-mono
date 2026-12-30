// packages/extensions/fireux-clients/entities/Client/server/create.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ClientCreate, ClientRead } from '../shared/client.model'

export function createClient(db: Firestore, transaction: Transaction, input: ClientCreate): ClientRead {
  const result = readEntityFields(input)
  if ('error' in result || !result.changes.name) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid Client name and description.' })
  }
  const document = { name: result.changes.name, description: result.changes.description ?? '' }
  const reference = db.collection('clients').doc()
  transaction.create(reference, document)
  return { id: reference.id, ...document }
}
