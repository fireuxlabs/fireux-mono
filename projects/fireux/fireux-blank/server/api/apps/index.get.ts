import { defineEventHandler, getQuery, setResponseHeader } from 'h3'
import { readAppCollection } from 'fireux-core/runtime/app/server/collection/read'
import { appFirestore } from '../../utils/app-firestore'

export default defineEventHandler(event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const { db, ecosystemId } = appFirestore(event)
  return readAppCollection(db, ecosystemId, getQuery(event))
})
