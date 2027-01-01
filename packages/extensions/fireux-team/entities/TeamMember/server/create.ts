// packages/extensions/fireux-team/entities/TeamMember/server/create.ts
import type { CollectionReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { TeamMember, TeamMemberCreate, TeamMemberRead } from '../shared/team-member.model'
import { memberFields } from './input'

export function createTeamMember(team: CollectionReference, transaction: Transaction, input: TeamMemberCreate): TeamMemberRead {
  const { name, work_role, status } = memberFields(input)
  if (!name || status !== undefined) throw createError({ statusCode: 400 })
  const record: TeamMember = { name, status: 'active', ...(work_role && { work_role }) }
  const ref = team.doc()
  transaction.create(ref, record)
  return { id: ref.id, ...record }
}
