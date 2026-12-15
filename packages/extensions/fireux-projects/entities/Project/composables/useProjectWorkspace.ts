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
  const provisioningError = shallowRef<unknown>()
  const { appUserDetail } = workspace

  if (import.meta.client) {
    watch(appUserDetail.data, async (member, _, onCleanup) => {
      provisioningError.value = undefined
      if (!member || member.myWorkspaces.length) return

      const request = new AbortController()
      onCleanup(() => request.abort())
      try {
        await project.provision(request.signal)
        if (!request.signal.aborted) await appUserDetail.refresh()
      } catch (cause) {
        if (!request.signal.aborted) provisioningError.value = cause
      }
    }, { immediate: true })
  }

  const context = { ...workspace, projectDetail, projectId, navigation, provisioningError }
  provide(projectWorkspaceKey, context)
  return context
}

export function useProjectWorkspace() {
  const workspace = inject(projectWorkspaceKey, null)
  if (!workspace) throw new Error('useProjectWorkspace() requires an ancestor that calls provideProjectWorkspace().')
  return workspace
}
