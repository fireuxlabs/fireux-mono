// packages/extensions/fireux-properties/server/api/property/index.get.ts
import { defineEventHandler } from 'h3'
import { readPropertyCollection } from '../../../entities/Property/server/read'

export default defineEventHandler((event) => {
  const { db } = useFirestoreRead(event)
  return readPropertyCollection(db)
})
