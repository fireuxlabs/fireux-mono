export function useWorkspace(type?: string, mode?: 'enter') {
  const { uid, ready, signInAnonymously } = useAuth()
  const appId = useRuntimeConfig().public.fireux?.appId
  const { $firebaseFetch } = useNuxtApp()
  const { data, status, error, refresh } = useFetch('/api/workspace', {
    $fetch: $firebaseFetch,
    key: () => `workspace:${appId}:${uid.value}`,
    server: false,
    serialize: false,
    enabled: () => !!uid.value && !!appId,
    dedupe: 'defer',
  })

  const current = computed(() => {
    const value = data.value
    if (!uid.value || status.value !== 'success') return
    if (value?.uid !== uid.value || value.appId !== appId) return
    return { myWorkspaces: value.myWorkspaces, participating: value.participating }
  })
  const entityId = computed(() => current.value?.myWorkspaces.find(ref => ref.type === type)?.id)

  // Only the entrance starts a session. Layouts, footers and capabilities just read.
  if (type && appId && mode === 'enter') {
    onMounted(() => {
      watch([ready, uid], async ([loaded, account], previous, onCleanup) => {
        if (!loaded) return
        const controller = new AbortController()
        const { signal } = controller
        onCleanup(() => controller.abort())
        try {
          if (!account) {
            if (!previous?.[1]) await signInAnonymously(signal)
            return
          }

          if (status.value === 'idle' || status.value === 'pending') await refresh()
          if (signal.aborted || uid.value !== account) return
          if (current.value?.myWorkspaces.length === 0) {
            const path = `/api/${type}`
            await $firebaseFetch(path, { method: 'POST', signal })
            if (signal.aborted || uid.value !== account) return
            await refresh({ dedupe: 'cancel' })
          }
          if (entityId.value) return
        } catch {
          // Never treat an acquisition or creation failure as an empty Workspace.
        }
        if (!signal.aborted && uid.value === account) {
          showError({ statusCode: error.value?.statusCode ?? 503, statusMessage: 'Could not open your Workspace' })
        }
      }, { immediate: true, flush: 'sync' })
    })
  }

  return { entityId, current, error }
}
