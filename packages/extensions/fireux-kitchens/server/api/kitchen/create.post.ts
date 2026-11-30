import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { createKitchen } from '../../kitchen/create'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const config = useRuntimeConfig(event)
  if (config.kitchen.scope !== 'owned' || config.kitchen.id ||
    config.public.fireux.appId !== 'misebox-app' ||
    config.firebase.projectId !== 'demo-misebox' || !isProvisioningTarget(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Kitchen creation requires the Misebox Kitchen development emulator' })
  }

  const { uid, db, signInProvider } = await requireFirebaseUser(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }
  const kitchen = await createKitchen(db, uid, await readBody(event))
  setResponseStatus(event, 201)
  return kitchen
})
