// packages/extensions/fireux-kitchens/entities/Kitchen/server/create.ts
import { readWorkspaceChanges } from 'fireux-workspace/entity'
import { createWorkspaceEntity } from 'fireux-workspace/server/create'
import { createError, readBody, readRawBody, sendNoContent, setResponseStatus, type H3Event } from 'h3'
import type { Kitchen } from '../shared/kitchen.model'
import { requireKitchenWorkspace } from './read'

export async function createKitchen(event: H3Event) {
  const scope = await requireKitchenWorkspace(event)
  const raw = await readRawBody(event)
  const document: Kitchen = { name: 'My Kitchen', description: '' }
  if (raw) {
    if (!isEntityEmulator(event)) {
      throw createError({ statusCode: 400, statusMessage: 'Kitchen creation does not accept fields.' })
    }
    const result = readWorkspaceChanges(await readBody(event))
    if ('error' in result || !result.changes.name) throw createError({ statusCode: 400, statusMessage: 'Invalid Kitchen.' })
    Object.assign(document, result.changes)
  }

  const id = isEntityEmulator(event)
    ? await scope.collection.firestore.runTransaction(async transaction => {
      const root = await entityEmulatorRoot(event, scope.uid, transaction)
      const ref = root.collection('kitchens').doc()
      transaction.create(ref, document)
      return ref.id
    })
    : await createWorkspaceEntity(scope, document)
  if (!id) return sendNoContent(event, 204)

  setResponseStatus(event, 201)
  return { id, ...document }
}
