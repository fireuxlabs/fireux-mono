import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { joinApp } from '../../../entities/AppUser/server/create'
import { isConfiguredAppId } from '../../../entities/App/server/read'
import { isProvisioningTarget } from '../../utils/firebase-admin'
import { requireFirebaseUser } from '../../utils/require-firebase-user'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const config = useRuntimeConfig(event)
  if (!isProvisioningTarget(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Joining requires the provisioning emulator database' })
  }

  const { uid, db } = await requireFirebaseUser(event)
  const appId = config.public.fireux.appId
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  return joinApp(db, appId, config.fireux.ecosystemId.trim() || undefined, uid)
})
