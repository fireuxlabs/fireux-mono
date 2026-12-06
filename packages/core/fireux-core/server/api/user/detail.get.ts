import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readUserDetail } from '../../../entities/User/server/read'
import { isProvisioningTarget } from '../../utils/firebase-admin'
import { requireFirebaseUser } from '../../utils/require-firebase-user'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, db } = await requireFirebaseUser(event)
  const user = await readUserDetail(db, uid)
  if (!user) {
    throw createError({
      statusCode: 404,
      statusMessage: 'User profile not found',
      data: { code: 'USER_PROFILE_NOT_FOUND', creationAvailable: isProvisioningTarget(event) },
    })
  }
  return user
})
