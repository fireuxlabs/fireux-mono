// packages/extensions/fireux-workspace/app/composables/useWorkspace.ts
export function useWorkspace() {
  const { user } = useAuth()
  const { workspace, home } = useWorkspaceRoute()
  const appId = useRuntimeConfig().public.fireux?.appId
  const { data, status, error, refresh } = useFirebaseFetch('/api/workspace', {
    key: () => `workspace:${appId}:${user.value?.uid}`,
    enabled: () => !!user.value && !!appId,
  })

  const current = computed(() => {
    const value = data.value
    if (!user.value || status.value !== 'success') return
    if (value?.uid !== user.value.uid || value.appId !== appId) return
    return { canCreate: value.canCreate, myWorkspaces: value.myWorkspaces, participating: value.participating }
  })

  const scope = computed(() => JSON.stringify([appId, user.value?.uid, workspace.value]))
  const selection = useState<Record<string, string>>('workspace:selection', () => ({}))
  const available = computed(() => current.value?.myWorkspaces.filter(ref => ref.type === workspace.value))
  const entityId = computed(() => {
    const id = selection.value[scope.value]
    return available.value?.find(ref => ref.id === id)?.id ?? available.value?.[0]?.id
  })

  function select(id: string) {
    if (!available.value?.some(ref => ref.id === id)) return false
    selection.value[scope.value] = id
    return true
  }

  return { workspace, home, entityId, current, status, error, refresh, select }
}

export function useWorkspaceRoute() {
  const route = useRoute()
  const { workspace: defaultType } = useAppConfig().app
  const workspace = computed(() => route.meta.workspace ?? defaultType)
  const home = computed(() => route.meta.workspace ? `/workspace/${route.meta.workspace}` : '/workspace')
  return { workspace, home }
}
