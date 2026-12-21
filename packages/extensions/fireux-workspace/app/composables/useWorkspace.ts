// packages/extensions/fireux-workspace/app/composables/useWorkspace.ts
export function useWorkspace() {
  const { user } = useAuth()
  const { workspace } = useAppConfig().app
  const appId = useRuntimeConfig().public.fireux?.appId
  const { $firebaseFetch } = useNuxtApp()
  const { data, status, error } = useFetch('/api/workspace', {
    $fetch: $firebaseFetch,
    key: () => `workspace:${appId}:${user.value?.uid}`,
    server: false,
    serialize: false,
    enabled: () => !!user.value && !!appId,
    dedupe: 'defer',
  })

  const current = computed(() => {
    const value = data.value
    if (!user.value || status.value !== 'success') return
    if (value?.uid !== user.value.uid || value.appId !== appId) return
    return { myWorkspaces: value.myWorkspaces, participating: value.participating }
  })
  const entityId = computed(() => current.value?.myWorkspaces.find(ref => ref.type === workspace)?.id)

  return { entityId, current, error }
}
