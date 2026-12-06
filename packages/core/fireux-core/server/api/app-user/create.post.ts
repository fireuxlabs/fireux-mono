import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { joinApp } from '../../../entities/AppUser/server/create'
import { isConfiguredAppId } from '../../../entities/App/server/read'
import { firebaseWritesAllowed } from '../../utils/firebase-access'
import { requireFirebaseUser } from '../../utils/require-firebase-user'
import { useFirestoreServer } from '../../utils/useFirestoreServer'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const config = useRuntimeConfig(event)
  if (!firebaseWritesAllowed) {
    throw createError({ statusCode: 503, statusMessage: 'App membership provisioning is unavailable' })
  }

  const { uid } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  const appId = config.public.fireux?.appId
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  return joinApp(db, appId, config.fireux?.ecosystemId?.trim() || undefined, uid)
})
