import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readAppUserDetail } from '../../app-user/operations/read-detail'
import { isFirestoreDocumentId } from '../../utils/firestore-document-id'
import { requireFirebaseUser } from '../../utils/require-firebase-user'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, db } = await requireFirebaseUser(event)
  const appId = useRuntimeConfig(event).public.fireux.appId.trim()
  if (!isFirestoreDocumentId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  return readAppUserDetail(db, appId, uid)
})
