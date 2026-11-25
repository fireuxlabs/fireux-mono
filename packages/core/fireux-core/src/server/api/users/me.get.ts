import { defineEventHandler, setResponseHeader } from 'h3'
import { readUserDetail } from '../../user/detail/read'
import { requireFirebaseUser } from '../../utils/require-firebase-user'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, db } = await requireFirebaseUser(event)
  return readUserDetail(db, uid)
})
