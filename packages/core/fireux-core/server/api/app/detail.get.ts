// packages/core/fireux-core/server/api/app/detail.get.ts
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { isConfiguredAppId, readAppDetail } from '../../../entities/App/server/read'
import { getRuntimeFirebase } from '../../utils/firebase-admin'

export default defineEventHandler(event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const { public: { fireux: { appId } }, fireux } = useRuntimeConfig(event)
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  const { db } = getRuntimeFirebase(event)
  return readAppDetail(db, fireux.ecosystemId.trim() || undefined, appId)
})
