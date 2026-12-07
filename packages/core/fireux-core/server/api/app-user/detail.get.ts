import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readAppUserDetail } from '../../../entities/AppUser/server/read'
import { isConfiguredAppId } from '../../../entities/App/server/read'
import { isFirebasePilotWriteTarget } from '../../utils/firebase-access'
import { requireFirebaseUser } from '../../utils/require-firebase-user'
import { useFirestoreServer } from '../../utils/useFirestoreServer'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, signInProvider } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  const { public: publicConfig, fireux } = useRuntimeConfig(event)
  const appId = publicConfig.fireux?.appId
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  const membership = await readAppUserDetail(db, appId, fireux?.ecosystemId?.trim() || undefined, uid)
  if (!membership) {
    throw createError({
      statusCode: 404,
      statusMessage: 'App membership not found',
      data: {
        code: 'APP_MEMBERSHIP_NOT_FOUND',
        creationAvailable: signInProvider !== 'anonymous' && isFirebasePilotWriteTarget(event),
      },
    })
  }
  return membership
})
