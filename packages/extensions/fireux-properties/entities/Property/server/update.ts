// packages/extensions/fireux-properties/entities/Property/server/update.ts
import { readWorkspaceChanges } from 'fireux-workspace/entity'
import type { WorkspaceEntityScope } from 'fireux-workspace/server/read'
import { createError } from 'h3'
import { readPropertyDetail } from './read'

export async function updateProperty(scope: WorkspaceEntityScope, readInput: () => Promise<unknown>) {
  return scope.collection.firestore.runTransaction(async (transaction) => {
    const { reference, property } = await readPropertyDetail(scope, transaction)
    const result = readWorkspaceChanges(await readInput())
    if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
    const { changes } = result
    transaction.update(reference, changes)
    return { ...property, ...changes }
  })
}
