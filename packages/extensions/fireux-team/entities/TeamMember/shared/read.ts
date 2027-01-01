// packages/extensions/fireux-team/entities/TeamMember/shared/read.ts
import type { TeamMemberRead } from './team-member.model'

export function toTeamMemberRead(id: string, data?: Record<string, unknown>): TeamMemberRead | undefined {
  if (!isFirestoreDocumentId(id) || !data) return
  const { name, work_role, status } = data
  if (typeof name !== 'string' || !name.trim() || (work_role !== undefined && typeof work_role !== 'string') ||
    (status !== 'active' && status !== 'inactive')) return
  return { id, name, status, ...(work_role && { work_role }) }
}
