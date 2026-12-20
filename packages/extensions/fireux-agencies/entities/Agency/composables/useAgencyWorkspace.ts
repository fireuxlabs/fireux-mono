export function useAgencyWorkspace() {
  const workspace = useWorkspace('agency')
  const agencyId = workspace.entityId
  const agencyDetail = useAgency().detail(agencyId)

  return { workspace, agencyId, agencyDetail, agency: agencyDetail.data }
}
