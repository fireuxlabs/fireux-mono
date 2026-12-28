// packages/extensions/fireux-products/entities/Product/server/update.ts
import { createError, readBody, type H3Event } from 'h3'
import { readFixtureProduct } from './read'
import { readProductInput } from './input'

export async function updateProduct(event: H3Event) {
  if (!isEntityEmulator(event)) throw createError({ statusCode: 403 })
  const { uid } = await requireFirebaseUser(event)
  const changes = readProductInput(await readBody(event))
  return useFirestoreServer(event).runTransaction(async transaction => {
    const { ref, product } = await readFixtureProduct(event, uid, transaction)
    transaction.update(ref, changes)
    return { ...product, ...changes }
  })
}
