// packages/extensions/fireux-workspace/server/api/workspace/index.get.ts
import { requireActiveApp } from 'fireux-core/server/app'
import { readAppUser } from 'fireux-core/server/app-user'
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readWorkspaceRefs } from '../../read'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const app = await requireActiveApp(event)
  const membership = await readAppUser(app, uid)
  if (!membership) {
    throw createError({
      statusCode: 404,
      statusMessage: 'App membership not found',
      data: { code: 'APP_MEMBERSHIP_NOT_FOUND' },
    })
  }

  return { appId: app.id, uid, myWorkspaces: readWorkspaceRefs(membership.get('myWorkspaces')) }
})
