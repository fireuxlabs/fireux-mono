export function useAgencyWorkspace(mode?: 'enter') {
  const workspace = useWorkspace('agency', mode)
  const agencyId = workspace.entityId
  const agencyDetail = useAgency().detail(agencyId)

  return { workspace, agencyId, agencyDetail, agency: agencyDetail.data }
}
