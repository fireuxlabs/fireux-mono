// packages/extensions/fireux-projects/entities/Project/server/update.ts
import { readWorkspaceChanges } from 'fireux-workspace/entity'
import type { WorkspaceEntityScope } from 'fireux-workspace/server/read'
import { createError } from 'h3'
import { readProjectDetail } from './read'

export async function updateProject(scope: WorkspaceEntityScope, readInput: () => Promise<unknown>) {
  return scope.collection.firestore.runTransaction(async (transaction) => {
    const { reference, project } = await readProjectDetail(scope, transaction)
    const result = readWorkspaceChanges(await readInput())
    if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
    const { changes } = result
    transaction.update(reference, changes)
    return { ...project, ...changes }
  })
}
