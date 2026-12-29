// packages/extensions/fireux-kitchens/server/api/kitchen/index.post.ts
import { readBody, setResponseStatus, defineEventHandler } from 'h3'
import { createKitchen } from '../../../entities/Kitchen/server/create'

export default defineEventHandler(async (event) => {
  const access = await requireEntityAccess(event, 'kitchen', 'create')
  const input = await readBody(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    await access.ids(transaction)
    return createKitchen(db, transaction, input)
  })
  setResponseStatus(event, 201)
  return saved
})
