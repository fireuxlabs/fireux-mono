import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { provisionUser } from '../../user/operations/provision'
import { requireFirebaseUser } from '../../utils/require-firebase-user'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { projectId, databaseId, emulatorProjectId } = useRuntimeConfig(event).firebase
  if (!import.meta.dev || !projectId.startsWith('demo-') ||
    projectId !== emulatorProjectId || databaseId !== 'user-provisioning') {
    throw createError({ statusCode: 503, statusMessage: 'User creation requires the provisioning emulator database' })
  }

  const { uid, db } = await requireFirebaseUser(event)
  const user = await provisionUser(db, uid, await readBody(event))
  setResponseStatus(event, 201)
  return user
})
