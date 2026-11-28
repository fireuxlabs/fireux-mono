import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readAppUserDetail } from '../../app-user/read'
import { isConfiguredAppId } from '../../app/read'
import { requireFirebaseUser } from '../../utils/require-firebase-user'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, db } = await requireFirebaseUser(event)
  const { public: { fireux: { appId } }, fireux } = useRuntimeConfig(event)
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  return readAppUserDetail(db, appId, fireux.ecosystemId.trim() || undefined, uid)
})
