import { createError, defineEventHandler, getQuery, setResponseHeader } from 'h3'
import { readAppCollection } from '../../app/operations/read-collection'
import { getRuntimeFirebase } from '../../utils/firebase-admin'

export default defineEventHandler(event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const ecosystemId = useRuntimeConfig(event).fireux.ecosystemId.trim()
  if (!ecosystemId) throw createError({ statusCode: 503, statusMessage: 'App Ecosystem is not configured' })
  const { db } = getRuntimeFirebase(event)
  return readAppCollection(db, ecosystemId, getQuery(event))
})
