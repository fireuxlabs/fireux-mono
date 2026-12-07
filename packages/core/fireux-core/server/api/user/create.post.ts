// packages/core/fireux-core/server/api/user/create.post.ts
import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { provisionUser } from '../../../entities/User/server/create'
import { isFirebasePilotWriteTarget } from '../../utils/firebase-access'
import { requireFirebaseUser } from '../../utils/require-firebase-user'
import { useFirestoreServer } from '../../utils/useFirestoreServer'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  if (!isFirebasePilotWriteTarget(event)) {
    throw createError({ statusCode: 503, statusMessage: 'User profile provisioning is unavailable' })
  }

  const { uid, signInProvider } = await requireFirebaseUser(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }
  const db = useFirestoreServer(event)
  const user = await provisionUser(db, uid, await readBody(event))
  setResponseStatus(event, 201)
  return user
})
