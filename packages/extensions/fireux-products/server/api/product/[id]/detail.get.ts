import { createError, defineEventHandler, getRouterParam, setResponseHeader } from 'h3'
import { readProductDetail } from '../../../product/read'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const { appId } = useRuntimeConfig(event).public.fireux
  if (!appId.trim()) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  let id: string
  try {
    id = decodeURIComponent(getRouterParam(event, 'id') ?? '')
  } catch {
    throw createError({ statusCode: 400, statusMessage: 'Invalid product ID' })
  }
  if (id !== id.trim() || !isFirestoreDocumentId(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid product ID' })
  }

  const { db } = getRuntimeFirebase(event)
  const product = await readProductDetail(db, appId, id)
  if (!product) {
    throw createError({ statusCode: 404, statusMessage: 'Product not found' })
  }
  return product
})
