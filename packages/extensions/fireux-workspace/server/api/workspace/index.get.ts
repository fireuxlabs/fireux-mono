// packages/extensions/fireux-workspace/server/api/workspace/index.get.ts
import { defineEventHandler, setResponseHeader } from 'h3'
import { readWorkspace } from '../../read'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  return readWorkspace(event, uid)
})
