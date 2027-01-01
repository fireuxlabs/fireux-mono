// projects/fireux/fireux-app/app/composables/useWorkspaceIdentity.ts
export function useWorkspaceIdentity() {
  const { project, ...actions } = useProjectWorkspace()
  const { business } = useBusinessWorkspace()

  const identity = computed(() => {
    if (business.value) return { name: business.value.name, avatar: { icon: 'i-lucide-building-2' } }
    if (project.value) return { name: project.value.name, avatar: { icon: 'i-lucide-house' } }
  })
  return { identity, entity: project, label: 'Project', ...actions }
}
