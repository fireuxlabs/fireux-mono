export function usePropertyWorkspace(mode?: 'enter') {
  const workspace = useWorkspace('property', mode)
  const propertyId = workspace.entityId
  const propertyDetail = useProperty().detail(propertyId)

  return { workspace, propertyId, propertyDetail, property: propertyDetail.data }
}
