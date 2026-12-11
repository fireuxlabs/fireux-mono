// packages/core/fireux-core/server/api/user/detail.get.ts
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readUserDetail } from '../../../entities/User/server/read'
import { requireFirebaseUser, useFirestoreServer } from '../../utils/firebase'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, signInProvider } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  const user = await readUserDetail(db, uid)
  if (!user) {
    throw createError({
      statusCode: 404,
      statusMessage: 'User profile not found',
      data: {
        code: 'USER_PROFILE_NOT_FOUND',
        creationAvailable: signInProvider !== 'anonymous',
      },
    })
  }
  return user
})
