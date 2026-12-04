// packages/extensions/fireux-projects/layer/app/Project/composables/useProject.ts
export function useProjectId() {
  return useProjectSelection().value?.id
}

export function useProject(id = useProjectId()) {
  return useAuthRead(id ? `/api/project/${encodeURIComponent(id)}/detail` : undefined)
}
