import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { joinApp } from '../../../app-user/operations/join'
import { isFirestoreDocumentId } from '../../../utils/firestore-document-id'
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
  const appId = config.public.fireux.appId.trim()
  const ecosystemId = config.fireux.ecosystemId.trim()
  if (!isFirestoreDocumentId(appId) || !ecosystemId) {
    throw createError({ statusCode: 503, statusMessage: 'App or Ecosystem is not configured' })
  }

  return joinApp(db, appId, ecosystemId, uid)
})
