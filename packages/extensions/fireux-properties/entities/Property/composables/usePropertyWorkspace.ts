export function usePropertyWorkspace() {
  const workspace = useWorkspace('property')
  const propertyId = workspace.entityId
  const propertyDetail = useProperty().detail(propertyId)

  return { workspace, propertyId, propertyDetail, property: propertyDetail.data }
}
