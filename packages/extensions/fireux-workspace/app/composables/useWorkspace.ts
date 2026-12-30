// packages/extensions/fireux-workspace/app/composables/useWorkspace.ts
export function useWorkspace() {
  const { user } = useAuth()
  const { workspace } = useAppConfig().app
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
  const selection = useState<string | undefined>('workspace:selection')
  const route = useRoute()
  const available = computed(() => current.value?.myWorkspaces.filter(ref => ref.type === workspace))
  const entityId = computed(() => {
    const id = selection.value
    return available.value?.find(ref => ref.id === id)?.id ?? available.value?.[0]?.id
  })

  function select(id: string) {
    if (!available.value?.some(ref => ref.id === id)) return false
    selection.value = id
    return true
  }

  function workspaceTo(path: string) {
    return { path, query: { workspaceId: entityId.value } }
  }

  watch(() => user.value?.uid, () => { selection.value = undefined }, { flush: 'sync' })
  watch([available, () => route.query.workspaceId], ([refs, id]) => {
    if (refs && typeof id === 'string') select(id)
  }, { immediate: true })

  return { entityId, current, status, error, refresh, select, workspaceTo }
}
