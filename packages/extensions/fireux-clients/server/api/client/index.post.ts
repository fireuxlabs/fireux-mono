// packages/extensions/fireux-clients/server/api/client/index.post.ts
import { readBody, setResponseStatus, defineEventHandler } from 'h3'
import { createClient } from '../../../entities/Client/server/create'

export default defineEventHandler(async (event) => {
  const access = await requireEntityAccess(event, 'client', 'create')
  const input = await readBody(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    await access.ids(transaction)
    return createClient(db, transaction, input)
  })
  setResponseStatus(event, 201)
  return saved
})
