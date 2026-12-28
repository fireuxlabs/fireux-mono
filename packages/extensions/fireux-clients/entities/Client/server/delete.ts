// packages/extensions/fireux-clients/entities/Client/server/delete.ts
import { createError, sendNoContent, type H3Event } from 'h3'
import { readClientDetail, requireClientWorkspace } from './read'

export async function deleteClient(event: H3Event) {
  if (!isEntityEmulator(event)) throw createError({ statusCode: 403 })
  const scope = await requireClientWorkspace(event)
  await scope.collection.firestore.runTransaction(async transaction => {
    const { reference } = await readClientDetail(scope, transaction)
    transaction.delete(reference)
  })
  return sendNoContent(event)
}
