// packages/core/fireux-core/server/api/app-user/index.get.ts
import { createError, defineEventHandler } from 'h3'
import { readAppUserCollection } from '../../../entities/AppUser/server/read'

export default defineEventHandler((event) => {
  const appId = useRuntimeConfig(event).public.fireux?.appId
  if (!isFirestoreDocumentId(appId)) throw createError({ statusCode: 404 })
  const { db } = useFirestoreRead(event, `apps/${appId}/users`)
  return readAppUserCollection(db, appId)
})
