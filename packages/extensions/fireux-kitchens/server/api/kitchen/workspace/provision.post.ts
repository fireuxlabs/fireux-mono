// packages/extensions/fireux-kitchens/server/api/kitchen/workspace/provision.post.ts
import { createError, defineEventHandler } from 'h3'
import { createKitchenWorkspace } from '../../../../entities/Kitchen/server/create'
import { hasMiseboxKitchenWorkspace } from '../../../../entities/Kitchen/server/read-scope'

export default defineEventHandler(async (event) => {
  if (!hasMiseboxKitchenWorkspace(event)) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen Workspace is unavailable.' })
  }
  return createKitchenWorkspace(event)
})
