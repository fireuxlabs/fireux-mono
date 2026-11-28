import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { joinApp } from '../../../app-user/create'
import { isConfiguredAppId } from '../../../app/read'
import { requireFirebaseUser } from '../../../utils/require-firebase-user'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const config = useRuntimeConfig(event)
  const { projectId, databaseId, emulatorProjectId } = config.firebase
  if (!import.meta.dev || !projectId.startsWith('demo-') ||
    projectId !== emulatorProjectId || databaseId !== 'user-provisioning') {
    throw createError({ statusCode: 503, statusMessage: 'Joining requires the provisioning emulator database' })
  }

  const { uid, db } = await requireFirebaseUser(event)
  const appId = config.public.fireux.appId
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  return joinApp(db, appId, config.fireux.ecosystemId.trim() || undefined, uid)
})
