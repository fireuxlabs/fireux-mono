// packages/extensions/fireux-clients/entities/Client/server/update.ts
import { GrpcStatus, type Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ClientRead, ClientUpdate } from '../shared/client.model'
import { readClientDetail } from './read'

export async function updateClient(db: Firestore, id: string, input: ClientUpdate): Promise<ClientRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Client ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  try {
    await db.collection('clients').doc(id).update(result.changes)
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === GrpcStatus.NOT_FOUND) {
      throw createError({ statusCode: 404 })
    }
    throw error
  }

  return readClientDetail(db, id)
}
