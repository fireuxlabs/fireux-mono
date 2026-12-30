// packages/core/fireux-core/server/api/user/index.get.ts
import { defineEventHandler } from 'h3'
import { readUserCollection } from '../../../entities/User/server/read'

export default defineEventHandler((event) => {
  const { db } = useFirestoreRead(event)
  return readUserCollection(db)
})
