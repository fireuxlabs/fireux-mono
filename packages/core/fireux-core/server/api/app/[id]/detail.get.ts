import { createError, defineEventHandler, getRouterParam, setResponseHeader } from 'h3'
import { readAppDetail } from '../../../../entities/App/server/read'
import { getRuntimeFirebase } from '../../../utils/firebase-admin'

export default defineEventHandler(event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const ecosystemId = useRuntimeConfig(event).fireux.ecosystemId.trim()
  if (!ecosystemId) throw createError({ statusCode: 503, statusMessage: 'App Ecosystem is not configured' })
  const { db } = getRuntimeFirebase(event)
  return readAppDetail(db, ecosystemId, getRouterParam(event, 'id', { decode: true }))
})
