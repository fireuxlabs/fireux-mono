// packages/core/fireux-core/server/api/app-user/index.get.ts
import { defineEventHandler } from 'h3'
import { readAppUserCollection } from '../../../entities/AppUser/server/read'

export default defineEventHandler((event) => {
  const { db, appId } = useFirestoreRead(event, 'app-user')
  return readAppUserCollection(db, appId)
})
