import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readAppUserDetail } from '../../../entities/AppUser/server/read'
import { isConfiguredAppId } from '../../../entities/App/server/read'
import { isProvisioningTarget } from '../../utils/firebase-admin'
import { requireFirebaseUser } from '../../utils/require-firebase-user'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, db } = await requireFirebaseUser(event)
  const { public: { fireux: { appId } }, fireux } = useRuntimeConfig(event)
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  const membership = await readAppUserDetail(db, appId, fireux.ecosystemId.trim() || undefined, uid)
  if (!membership) {
    throw createError({
      statusCode: 404,
      statusMessage: 'App membership not found',
      data: { code: 'APP_MEMBERSHIP_NOT_FOUND', creationAvailable: isProvisioningTarget(event) },
    })
  }
  return membership
})
