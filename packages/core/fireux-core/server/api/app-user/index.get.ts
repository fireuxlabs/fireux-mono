// packages/core/fireux-core/server/api/app-user/index.get.ts
import { createError, defineEventHandler } from 'h3'
import { readAppUser, requireAppUserScope } from '../../../entities/AppUser/server/read'

export default defineEventHandler(async (event) => {
  const scope = await requireAppUserScope(event)
  const membership = await readAppUser(scope)
  if (!membership) {
    throw createError({
      statusCode: 404,
      statusMessage: 'App membership not found',
      data: { code: 'APP_MEMBERSHIP_NOT_FOUND' },
    })
  }
  return membership
})
