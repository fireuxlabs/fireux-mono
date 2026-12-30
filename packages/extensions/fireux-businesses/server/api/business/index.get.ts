// packages/extensions/fireux-businesses/server/api/business/index.get.ts
import { defineEventHandler } from 'h3'
import { readBusinessCollection } from '../../../entities/Business/server/read'

export default defineEventHandler((event) => {
  const { db } = useFirestoreRead(event)
  return readBusinessCollection(db)
})
