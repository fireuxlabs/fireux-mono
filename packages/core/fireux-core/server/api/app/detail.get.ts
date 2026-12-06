// packages/core/fireux-core/server/api/app/detail.get.ts
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { isConfiguredAppId, readAppDetail } from '../../../entities/App/server/read'
import { useFirestoreServer } from '../../utils/useFirestoreServer'

export default defineEventHandler(event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const { public: publicConfig, fireux } = useRuntimeConfig(event)
  const appId = publicConfig.fireux?.appId
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  const db = useFirestoreServer(event)
  return readAppDetail(db, fireux?.ecosystemId?.trim() || undefined, appId)
})
