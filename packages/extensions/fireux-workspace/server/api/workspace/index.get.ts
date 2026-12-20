import { defineEventHandler, setResponseHeader } from 'h3'
import { readWorkspace } from '../../read'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const { app, member, refs } = await readWorkspace(event, uid)

  return { appId: app.id, uid, participating: !!member, myWorkspaces: refs }
})
