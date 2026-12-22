// packages/extensions/fireux-workspace/server/api/workspace/index.get.ts
import { defineEventHandler, setResponseHeader } from 'h3'
import { readWorkspace, requireWorkspaceBinding } from '../../read'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { canCreate } = requireWorkspaceBinding(event)
  const { uid } = await requireFirebaseUser(event)
  const { app, member, refs } = await readWorkspace(event, uid)

  return { appId: app.id, uid, canCreate, participating: !!member, myWorkspaces: refs }
})
