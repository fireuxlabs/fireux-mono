import { createError, defineEventHandler, getHeader, setResponseHeader } from 'h3'
import { readAppUserDetail } from '../../../entities/AppUser/server/read'
import { isConfiguredAppId } from '../../../entities/App/server/read'
import { requireFirebaseUser, useFirestoreServer } from '../../utils/firebase'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const page = getHeader(event, 'x-fireux-identity-page')
  let stage = 'verify identity'
  event.node.res.once('finish', () => {
    const status = event.node.res.statusCode
    if (status >= 500) {
      console.error('[AppUser Detail]', {
        stage,
        status,
        page: page && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(page) ? page : undefined,
      })
    }
  })
  const { uid, signInProvider } = await requireFirebaseUser(event)
  stage = 'resolve App configuration'
  const { public: publicConfig, fireux } = useRuntimeConfig(event)
  const appId = publicConfig.fireux?.appId
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  stage = 'acquire Firestore'
  const db = useFirestoreServer(event)
  stage = 'read and validate App membership'
  const membership = await readAppUserDetail(db, appId, fireux?.ecosystemId?.trim() || undefined, uid)
  if (!membership) {
    throw createError({
      statusCode: 404,
      statusMessage: 'App membership not found',
      data: {
        code: 'APP_MEMBERSHIP_NOT_FOUND',
        creationAvailable: signInProvider !== 'anonymous',
      },
    })
  }
  return { ...membership, uid }
})
