// packages/extensions/fireux-products/server/api/product/index.get.ts
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readProductCollection } from '../../../entities/Product/server/read'

export default defineEventHandler((event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const { appId } = useRuntimeConfig(event).public.fireux
  if (!appId.trim()) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  const db = useFirestoreServer(event)
  return readProductCollection(db, appId)
})
