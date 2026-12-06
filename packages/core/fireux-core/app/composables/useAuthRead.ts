// packages/core/fireux-core/app/composables/useAuthRead.ts
/** Share a protected endpoint within the App's root Firebase Auth session. */
export function useAuthRead<Path extends `/api/${string}`>(endpoint?: Path) {
  const { $firebaseFetch } = useNuxtApp()
  const session = useAuth()
  const user = computed(() => session?.ready.value ? session.user.value : null)
  const read = useAsyncData(authReadKey(endpoint), (_, { signal }) => {
    if (!user.value || !endpoint) throw createError({ statusCode: 401, statusMessage: 'Sign-in required' })
    return $firebaseFetch(endpoint, { signal })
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

export function clearAuthRead(endpoint: `/api/${string}`) {
  clearNuxtData(authReadKey(endpoint))
}

function authReadKey(endpoint?: `/api/${string}`) {
  return `auth-read:${endpoint}`
}
