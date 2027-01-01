// packages/extensions/fireux-team/entities/TeamMember/shared/team-member.model.ts
export type TeamMember = {
  name: string
  work_role?: string
  status: 'active' | 'inactive'
}

export type TeamMemberCreate = Pick<TeamMember, 'name' | 'work_role'>
export type TeamMemberRead = TeamMember & { id: string }
export type TeamMemberUpdate = Partial<Pick<TeamMember, 'name' | 'status'>> & { work_role?: string | null }
