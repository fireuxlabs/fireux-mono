import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { provisionUser } from '../../../entities/User/server/create'
import { isProvisioningTarget } from '../../utils/firebase-access'
import { requireFirebaseUser } from '../../utils/require-firebase-user'
import { useFirestoreServer } from '../../utils/useFirestoreServer'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  if (!isProvisioningTarget(event)) {
    throw createError({ statusCode: 503, statusMessage: 'User creation requires the provisioning emulator database' })
  }

  const { uid } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  const user = await provisionUser(db, uid, await readBody(event))
  setResponseStatus(event, 201)
  return user
})
