// projects/fireux/fireux-app/app/composables/useWorkspaceIdentity.ts
import { ProjectCell } from '#components'

export function useWorkspaceIdentity() {
  const { project, ...actions } = useProjectWorkspace()
  const { business } = useBusinessWorkspace()

  const identity = computed(() => {
    if (business.value) return { name: business.value.name, avatar: { icon: 'i-lucide-building-2' } }
    if (project.value) return { name: project.value.name, avatar: { icon: 'i-lucide-house' } }
  })
  const Cell = (props: { logoSrc?: string }) => project.value && h(ProjectCell, { ...props, project: project.value, to: false })
  return { identity, Cell, entity: project, label: 'Project', ...actions }
}
