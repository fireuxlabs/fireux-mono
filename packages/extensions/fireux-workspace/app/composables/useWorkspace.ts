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
  const entityId = computed(() => current.value?.myWorkspaces.find(ref => ref.type === workspace)?.id)

  return { entityId, current, status, error, refresh }
}
