// packages/extensions/fireux-clients/entities/Client/server/create.ts
import { readWorkspaceChanges } from 'fireux-workspace/entity'
import { createWorkspaceEntity } from 'fireux-workspace/server/create'
import { createError, readBody, readRawBody, sendNoContent, setResponseStatus, type H3Event } from 'h3'
import { requireClientWorkspace } from './read'
import type { Client } from '../shared/client.model'

export async function createClient(event: H3Event) {
  const scope = await requireClientWorkspace(event)
  const raw = await readRawBody(event)
  const document: Client = { name: 'My Client', description: '' }
  if (raw) {
    if (!isEntityEmulator(event)) {
      throw createError({ statusCode: 400, statusMessage: 'Client creation does not accept fields.' })
    }
    const result = readWorkspaceChanges(await readBody(event))
    if ('error' in result || !result.changes.name) throw createError({ statusCode: 400, statusMessage: 'Invalid Client.' })
    Object.assign(document, result.changes)
  }

  const id = isEntityEmulator(event)
    ? await scope.collection.firestore.runTransaction(async transaction => {
      const root = await entityEmulatorRoot(event, scope.uid, transaction)
      const ref = root.collection('clients').doc()
      transaction.create(ref, document)
      return ref.id
    })
    : await createWorkspaceEntity(scope, document)
  if (!id) return sendNoContent(event, 204)

  setResponseStatus(event, 201)
  return { id, ...document }
}
