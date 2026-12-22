// packages/extensions/fireux-workspace/server/api/workspace/index.get.ts
import { defineEventHandler, setResponseHeader } from 'h3'
import { readWorkspace, requireWorkspaceBinding } from '../../read'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  requireWorkspaceBinding(event)
  const { uid } = await requireFirebaseUser(event)
  const { app, member, refs } = await readWorkspace(event, uid)

  return { appId: app.id, uid, participating: !!member, myWorkspaces: refs }
})
