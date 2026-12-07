import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { joinApp } from '../../../entities/AppUser/server/create'
import { isConfiguredAppId } from '../../../entities/App/server/read'
import { requireFirebaseUser } from '../../utils/require-firebase-user'
import { useFirestoreServer } from '../../utils/useFirestoreServer'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const config = useRuntimeConfig(event)
  const { uid, signInProvider } = await requireFirebaseUser(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }
  const db = useFirestoreServer(event)
  const appId = config.public.fireux?.appId
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  return joinApp(db, appId, config.fireux?.ecosystemId?.trim() || undefined, uid)
})
