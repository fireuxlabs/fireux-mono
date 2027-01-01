// packages/extensions/fireux-team/server/api/workspace/[type]/[id]/team-members/index.post.ts
import { defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { createTeamMember } from '../../../../../../entities/TeamMember/server/create'
import type { TeamMemberCreate } from '../../../../../../entities/TeamMember/shared/team-member.model'
import { teamCollection } from '../../../../../parent'

export default defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const input = await readBody<TeamMemberCreate>(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    const team = await teamCollection(event, uid, db, transaction)
    return createTeamMember(team, transaction, input)
  })
  setResponseStatus(event, 201)
  return saved
})
