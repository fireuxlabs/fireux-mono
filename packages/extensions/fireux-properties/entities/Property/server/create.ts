// packages/extensions/fireux-properties/entities/Property/server/create.ts
import { readWorkspaceChanges } from 'fireux-workspace/entity'
import { createWorkspaceEntity } from 'fireux-workspace/server/create'
import { createError, readBody, readRawBody, sendNoContent, setResponseStatus, type H3Event } from 'h3'
import { requirePropertyWorkspace } from './read'
import type { Property } from '../shared/property.model'

export async function createProperty(event: H3Event) {
  const scope = await requirePropertyWorkspace(event)
  const raw = await readRawBody(event)
  const document: Property = { name: 'My Property', description: '' }
  if (raw) {
    if (!isEntityEmulator(event)) {
      throw createError({ statusCode: 400, statusMessage: 'Property creation does not accept fields.' })
    }
    const result = readWorkspaceChanges(await readBody(event))
    if ('error' in result || !result.changes.name) throw createError({ statusCode: 400, statusMessage: 'Invalid Property.' })
    Object.assign(document, result.changes)
  }

  const id = isEntityEmulator(event)
    ? await scope.collection.firestore.runTransaction(async transaction => {
      const root = await entityEmulatorRoot(event, scope.uid, transaction)
      const ref = root.collection('properties').doc()
      transaction.create(ref, document)
      return ref.id
    })
    : await createWorkspaceEntity(scope, document)
  if (!id) return sendNoContent(event, 204)

  setResponseStatus(event, 201)
  return { id, ...document }
}
