// packages/extensions/fireux-projects/entities/Project/server/delete.ts
import { createError, sendNoContent, type H3Event } from 'h3'
import { readProjectDetail, requireProjectWorkspace } from './read'

export async function deleteProject(event: H3Event) {
  if (!isEntityEmulator(event)) throw createError({ statusCode: 403 })
  const scope = await requireProjectWorkspace(event)
  await scope.collection.firestore.runTransaction(async transaction => {
    const { reference } = await readProjectDetail(scope, transaction)
    transaction.delete(reference)
  })
  return sendNoContent(event)
}
