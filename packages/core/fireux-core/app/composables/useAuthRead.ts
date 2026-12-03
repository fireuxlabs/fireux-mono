// packages/core/fireux-core/app/composables/useAuthRead.ts
/** Share a protected endpoint within the App's root Firebase Auth session. */
export function useAuthRead<Path extends `/api/${string}`>(endpoint?: Path) {
  const session = useAuth()
  const user = computed(() => session?.ready.value ? session.user.value : null)
  const read = useAsyncData(`auth-read:${endpoint}`, async (_, { signal }) => {
    const account = user.value
    if (!account || !endpoint) throw createError({ statusCode: 401, statusMessage: 'Sign-in required' })

    const token = await account.getIdToken()
    signal.throwIfAborted()
    return $fetch(endpoint, {
      headers: { Authorization: `Bearer ${token}` },
      retry: 0,
      signal,
    })
  }, {
    server: false,
    serialize: false,
    enabled: () => Boolean(endpoint && user.value),
    watch: [user],
    dedupe: 'defer',
  })

  // Clear the previous account before Nuxt schedules the next read.
  watch(user, () => read.clear(), { flush: 'sync' })
  return read
}
