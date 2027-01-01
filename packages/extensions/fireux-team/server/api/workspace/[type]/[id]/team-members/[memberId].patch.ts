// packages/extensions/fireux-team/server/api/workspace/[type]/[id]/team-members/[memberId].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, sendNoContent, setResponseHeader } from 'h3'
import { updateTeamMember } from '../../../../../../entities/TeamMember/server/update'
import type { TeamMemberUpdate } from '../../../../../../entities/TeamMember/shared/team-member.model'
import { teamCollection } from '../../../../../parent'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'memberId', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const input = await readBody<TeamMemberUpdate>(event)
  const db = useFirestoreServer(event)
  await db.runTransaction(async transaction => {
    const team = await teamCollection(event, uid, db, transaction)
    await updateTeamMember(team, transaction, id, input)
  })
  return sendNoContent(event)
})
