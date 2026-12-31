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
  const scope = computed(() => JSON.stringify(['workspace', appId, user.value?.uid, workspace]))
  const selection = useState<{ key: string; id: string } | undefined>('workspace:selection')
  const available = computed(() => current.value?.myWorkspaces.filter(ref => ref.type === workspace))

  watch([scope, available], ([key, refs]) => {
    if (selection.value?.key !== key) selection.value = undefined
    if (!refs || !import.meta.client) return
    const selected = selection.value?.id
    if (selected && refs.some(ref => ref.id === selected)) return
    selection.value = undefined
    try {
      const id = sessionStorage.getItem(key)
      if (id && refs.some(ref => ref.id === id)) selection.value = { key, id }
      else if (id !== null) sessionStorage.removeItem(key)
    } catch {
      // Storage may be unavailable in this tab.
    }
  }, { immediate: true, flush: 'sync' })

  const entityId = computed(() => {
    const id = selection.value?.key === scope.value ? selection.value.id : undefined
    return available.value?.find(ref => ref.id === id)?.id ?? available.value?.[0]?.id
  })

  function select(id: string) {
    if (!available.value?.some(ref => ref.id === id)) return false
    const key = scope.value
    selection.value = { key, id }
    try {
      sessionStorage.setItem(key, id)
    } catch {
      // Keep the in-memory selection.
    }
    return true
  }

  return { entityId, current, status, error, refresh, select }
}
