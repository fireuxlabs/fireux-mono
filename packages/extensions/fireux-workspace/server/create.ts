// packages/extensions/fireux-workspace/server/create.ts
import { createAppUser } from 'fireux-core/server/app-user/create'
import { createError } from 'h3'
import { readWorkspace, type WorkspaceEntityScope } from './read'

export async function createWorkspaceEntity(
  scope: WorkspaceEntityScope,
  document: Record<string, unknown>,
  mode: 'initial' | 'explicit' = 'initial',
) {
  if (scope.canCreate !== true) {
    throw createError({ statusCode: 403, statusMessage: 'Entity creation is unavailable' })
  }
  const { event, uid, type, collection } = scope
  const entity = collection.doc()

  return collection.firestore.runTransaction(async (transaction) => {
    const { app, member, refs } = await readWorkspace(event, uid, transaction)
    if (mode === 'initial' && refs.length) return
    if (!member && mode === 'explicit') {
      throw createError({ statusCode: 403, statusMessage: 'App membership is required' })
    }

    const myWorkspaces = [...refs, { type, id: entity.id }]
    transaction.create(entity, document)
    if (member) transaction.update(member.ref, { myWorkspaces })
    else createAppUser(transaction, app, uid, { myWorkspaces })

    return entity.id
  })
}
