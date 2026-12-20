export function useWorkspace(type?: string) {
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

  if (type && appId) {
    onMounted(() => {
      // The page, Footer and editors share one acquisition until the last consumer leaves.
      const active = useState<{
        account: string | undefined
        controller: AbortController
        consumers: number
      } | undefined>(`workspace:${appId}:${type}`)

      watch([ready, uid], async ([loaded, account], previous, onCleanup) => {
        if (!loaded) return
        if (!active.value || active.value.account !== account) {
          active.value?.controller.abort()
          active.value = { account, controller: new AbortController(), consumers: 0 }
        }
        const session = active.value
        onCleanup(() => {
          if (--session.consumers) return
          session.controller.abort()
          if (active.value === session) active.value = undefined
        })
        if (++session.consumers > 1) return

        const { signal } = session.controller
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
