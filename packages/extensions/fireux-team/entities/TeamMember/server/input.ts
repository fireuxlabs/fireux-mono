// packages/extensions/fireux-team/entities/TeamMember/server/input.ts
import { createError } from 'h3'
import type { TeamMemberUpdate } from '../shared/team-member.model'

export function memberFields(input: unknown): TeamMemberUpdate {
  if (!input || typeof input !== 'object' || Array.isArray(input) || !Object.keys(input).length) {
    throw createError({ statusCode: 400 })
  }
  const fields: TeamMemberUpdate = {}
  for (const [key, value] of Object.entries(input)) {
    if (key === 'name' && typeof value === 'string' && value.trim()) fields.name = value.trim()
    else if (key === 'work_role' && (value === null || typeof value === 'string')) fields.work_role = value?.trim() || null
    else if (key === 'status' && (value === 'active' || value === 'inactive')) fields.status = value
    else throw createError({ statusCode: 400 })
  }
  return fields
}
