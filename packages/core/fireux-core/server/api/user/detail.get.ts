import { createError, defineEventHandler, getHeader, setResponseHeader } from 'h3'
import { readUserDetail } from '../../../entities/User/server/read'
import { requireFirebaseUser, useFirestoreServer } from '../../utils/firebase'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const page = getHeader(event, 'x-fireux-identity-page')
  if (page && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(page)) {
    event.node.res.once('finish', () => {
      console.info('[User Detail]', { page, status: event.node.res.statusCode })
    })
  }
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
