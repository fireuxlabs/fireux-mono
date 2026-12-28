// packages/extensions/fireux-products/entities/Product/server/delete.ts
import { createError, sendNoContent, type H3Event } from 'h3'
import { readFixtureProduct } from './read'

export async function deleteProduct(event: H3Event) {
  if (!isEntityEmulator(event)) throw createError({ statusCode: 403 })
  const { uid } = await requireFirebaseUser(event)
  await useFirestoreServer(event).runTransaction(async transaction => {
    const { ref } = await readFixtureProduct(event, uid, transaction)
    transaction.delete(ref)
  })
  return sendNoContent(event)
}
