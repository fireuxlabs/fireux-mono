// packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts
import type { InjectionKey } from 'vue'

const projectWorkspaceKey: InjectionKey<ReturnType<typeof provideProjectWorkspace>> = Symbol('projectWorkspace')

const navigation = [
  { label: 'Ecosystems', icon: 'i-lucide-network', to: '/workspace/ecosystems' },
]

export function provideProjectWorkspace(workspace: ReturnType<typeof provideWorkspace>) {
  const projectId = computed(() => {
    const membership = workspace.appUser.detail.data.value
    return membership?.myWorkspaces.find(reference => reference.type === 'project')?.id
  })

  const { detail: project } = useProject(projectId)
  const context = { ...workspace, project, projectId, navigation }
  provide(projectWorkspaceKey, context)
  return context
}

export function useProjectWorkspace() {
  const workspace = inject(projectWorkspaceKey, null)
  if (!workspace) throw new Error('useProjectWorkspace() requires an ancestor that calls provideProjectWorkspace().')
  return workspace
}
