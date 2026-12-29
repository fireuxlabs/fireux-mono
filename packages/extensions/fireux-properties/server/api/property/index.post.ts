// packages/extensions/fireux-properties/server/api/property/index.post.ts
import { readBody, setResponseStatus, defineEventHandler } from 'h3'
import { createProperty } from '../../../entities/Property/server/create'

export default defineEventHandler(async (event) => {
  const access = await requireEntityAccess(event, 'property', 'create')
  const input = await readBody(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    await access.ids(transaction)
    return createProperty(db, transaction, input)
  })
  setResponseStatus(event, 201)
  return saved
})
