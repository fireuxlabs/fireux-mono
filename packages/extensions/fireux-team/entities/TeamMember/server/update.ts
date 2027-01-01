// packages/extensions/fireux-team/entities/TeamMember/server/update.ts
import { FieldValue, type CollectionReference, type Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { toTeamMemberRead } from '../shared/read'
import type { TeamMemberUpdate } from '../shared/team-member.model'
import { memberFields } from './input'

export async function updateTeamMember(team: CollectionReference, transaction: Transaction, id: string, input: TeamMemberUpdate) {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const changes = memberFields(input)
  const ref = team.doc(id)
  const member = toTeamMemberRead(id, (await transaction.get(ref)).data())
  if (!member) throw createError({ statusCode: 404 })
  if (changes.work_role === null) {
    transaction.update(ref, { ...changes, work_role: FieldValue.delete() })
  } else {
    transaction.update(ref, changes)
  }
}
