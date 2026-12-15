// packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts
import type { InjectionKey } from 'vue'

const projectWorkspaceKey: InjectionKey<ReturnType<typeof provideProjectWorkspace>> = Symbol('projectWorkspace')

const navigation = [
  { label: 'Ecosystems', icon: 'i-lucide-network', to: '/workspace/ecosystems' },
]

export function provideProjectWorkspace(workspace: ReturnType<typeof provideWorkspace>) {
  const projectId = computed(() => {
    const membership = workspace.appUserDetail.data.value
    return membership?.myWorkspaces.find(reference => reference.type === 'project')?.id
  })

  const project = useProject()
  const projectDetail = project.detail(projectId)
  const provisioningError = useWorkspaceProvisioning(workspace, project.provision)

  const context = {
    ...workspace,
    projectDetail,
    projectId,
    navigation,
    error: computed(() => provisioningError.value ?? workspace.appUserDetail.error.value ?? projectDetail.error.value),
  }
  provide(projectWorkspaceKey, context)
  return context
}

export function useProjectWorkspace() {
  const workspace = inject(projectWorkspaceKey, null)
  if (!workspace) throw new Error('useProjectWorkspace() requires an ancestor that calls provideProjectWorkspace().')
  return workspace
}
