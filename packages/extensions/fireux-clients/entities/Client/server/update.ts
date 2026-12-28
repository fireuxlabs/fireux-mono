// packages/extensions/fireux-clients/entities/Client/server/update.ts
import { readWorkspaceChanges } from 'fireux-workspace/entity'
import type { WorkspaceEntityScope } from 'fireux-workspace/server/read'
import { createError } from 'h3'
import { readClientDetail } from './read'

export async function updateClient(scope: WorkspaceEntityScope, readInput: () => Promise<unknown>) {
  return scope.collection.firestore.runTransaction(async (transaction) => {
    const { reference, client } = await readClientDetail(scope, transaction)
    const result = readWorkspaceChanges(await readInput())
    if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
    const { changes } = result
    transaction.update(reference, changes)
    return { ...client, ...changes }
  })
}
