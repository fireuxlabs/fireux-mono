// packages/extensions/fireux-properties/entities/Property/server/delete.ts
import { createError, sendNoContent, type H3Event } from 'h3'
import { readPropertyDetail, requirePropertyWorkspace } from './read'

export async function deleteProperty(event: H3Event) {
  if (!isEntityEmulator(event)) throw createError({ statusCode: 403 })
  const scope = await requirePropertyWorkspace(event)
  await scope.collection.firestore.runTransaction(async transaction => {
    const { reference } = await readPropertyDetail(scope, transaction)
    transaction.delete(reference)
  })
  return sendNoContent(event)
}
