// packages/extensions/fireux-clients/entities/Client/server/create.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { ClientCreate, ClientRead } from '../shared/client.model'

export async function createClient(db: Firestore, input: ClientCreate): Promise<ClientRead> {
  const result = readEntityFields(input)
  if ('error' in result || !result.changes.name) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid Client name and description.' })
  }
  const document = { name: result.changes.name, description: result.changes.description ?? '' }
  const reference = await db.collection('clients').add(document)
  return { id: reference.id, ...document }
}
