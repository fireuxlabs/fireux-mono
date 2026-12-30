// packages/extensions/fireux-workspace/server/read.ts
import { readAppParticipation } from 'fireux-core/server/app-user'
import type { H3Event } from 'h3'

export async function readWorkspace(event: H3Event, uid: string) {
  const { app, member, refs, isGlobal } = await readAppParticipation(event, uid)
  return { appId: app.id, uid, canCreate: isGlobal, participating: !!member, myWorkspaces: refs }
}
