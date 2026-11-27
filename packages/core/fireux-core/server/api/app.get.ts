import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readAppDetail } from '../app/operations/read-detail'
import { getRuntimeFirebase } from '../utils/firebase-admin'
import { isFirestoreDocumentId } from '../utils/firestore-document-id'

export default defineEventHandler(event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const { public: { fireux: { appId } }, fireux } = useRuntimeConfig(event)
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(appId) || !isFirestoreDocumentId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  const { db } = getRuntimeFirebase(event)
  return readAppDetail(db, fireux.ecosystemId.trim() || undefined, appId)
})
