// packages/core/fireux-core/server/api/app/index.get.ts
import { defineEventHandler } from 'h3'
import { readAppCollection } from '../../../entities/App/server/read'

export default defineEventHandler((event) => {
  const { db } = useFirestoreRead(event)
  return readAppCollection(db)
})
