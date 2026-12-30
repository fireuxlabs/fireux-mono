// packages/extensions/fireux-clients/entities/Client/server/update.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ClientRead, ClientUpdate } from '../shared/client.model'
import { readClientDetail } from './read'

export async function updateClient(db: Firestore, id: string, input: ClientUpdate): Promise<ClientRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Client ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  await updateEntityDocument(db.collection('clients').doc(id), result.changes)
  return readClientDetail(db, id)
}
