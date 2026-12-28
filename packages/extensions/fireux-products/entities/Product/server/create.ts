// packages/extensions/fireux-products/entities/Product/server/create.ts
import { requireActiveApp } from 'fireux-core/server/app'
import { createError, readBody, setResponseStatus, type H3Event } from 'h3'
import { readProductInput } from './input'

export async function createProduct(event: H3Event) {
  if (!isEntityEmulator(event)) throw createError({ statusCode: 403 })
  const { uid } = await requireFirebaseUser(event)
  const { name, description = '', kind } = readProductInput(await readBody(event))
  if (!name || !kind) throw createError({ statusCode: 400 })
  const db = useFirestoreServer(event)
  const ref = db.collection('products').doc()
  const product = { name, description, kind }
  await db.runTransaction(async transaction => {
    const app = await requireActiveApp(event, transaction)
    transaction.create(ref, { ...product, source_app_id: app.id, status: 'published', fixture_uid: uid })
  })
  setResponseStatus(event, 201)
  return { id: ref.id, ...product }
}
