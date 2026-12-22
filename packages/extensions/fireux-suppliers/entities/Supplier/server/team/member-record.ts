// packages/extensions/fireux-suppliers/entities/Supplier/server/team/member-record.ts
export function buildSupplierTeamMemberRecord(input: {
  name: string
  userId?: string
  roleIds?: string[]
}) {
  return {
    name: input.name,
    user_id: input.userId || '',
    role_ids: input.roleIds || [],
  }
}
