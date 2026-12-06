import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { createProject } from '../../project/create'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const config = useRuntimeConfig(event)
  if (config.public.fireux.appId !== 'fireux-app' ||
    config.firebase.projectId !== 'demo-fireux-projects' || !isProvisioningTarget(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Project creation requires the FireUX Project development emulator' })
  }

  const { uid, signInProvider } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }
  const project = await createProject(db, uid, await readBody(event))
  setResponseStatus(event, 201)
  return project
})
