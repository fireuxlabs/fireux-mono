import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readAppMembershipCount } from '../../app-user/operations/count-memberships'
import { isFirestoreDocumentId } from '../../utils/firestore-document-id'
import { requireFirebaseUser } from '../../utils/require-firebase-user'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, db } = await requireFirebaseUser(event)
  const config = useRuntimeConfig(event)
  const appId = config.public.fireux.appId.trim()
  const ecosystemId = config.fireux.ecosystemId.trim()
  if (!isFirestoreDocumentId(appId) || !ecosystemId) {
    throw createError({ statusCode: 503, statusMessage: 'App or Ecosystem is not configured' })
  }

  return readAppMembershipCount(db, appId, ecosystemId, uid)
})
