// packages/extensions/fireux-clients/entities/Client/server/update.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { identityPatch } from 'fireux-workspace/server/identity'
import { clientIdentityFields, type ClientRead, type ClientUpdate } from '../shared/client.model'
import { toClientRead } from './read'

export async function updateClient(db: Firestore, transaction: Transaction, id: string, input: ClientUpdate): Promise<ClientRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Client ID' })
  const reference = db.collection('clients').doc(id)
  const doc = await transaction.get(reference)
  const current = toClientRead(doc)
  if (!current) throw createError({ statusCode: 404 })
  const { changes, patch } = identityPatch(input, clientIdentityFields, doc)
  transaction.update(reference, patch)
  return { ...current, ...changes }
}
