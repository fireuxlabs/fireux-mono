// packages/core/fireux-core/app/composables/useFirebaseFetch.ts
const authenticated = defineUseFetchAddon({
  key: () => useNuxtApp().$firebaseReads?.user.value?.uid ?? null,
  setup(options) {
    const { $firebaseFetch, $firebaseReads } = useNuxtApp()
    const uid = () => $firebaseReads?.user.value?.uid
    const { key, enabled = true, getCachedData } = options
    const ready = () => !!uid() && toValue(enabled)
    // Nuxt calls the transport directly. Its full $fetch interface also exposes raw and create.
    Object.assign(options, { $fetch: $firebaseFetch, server: false, serialize: false, enabled: ready })
    if (options.watch !== false && options.immediate !== false) {
      options.watch = [...(options.watch ?? []), uid, ready]
    }

    if (key) {
      // Preserve caller-owned reactive keys used by useNuxtData and refreshNuxtData.
      options.key = () => {
        const account = uid()
        const name = typeof key === 'string' ? JSON.stringify([account, key]) : toValue(key)
        $firebaseReads?.keys.add(name)
        return name
      }
    } else {
      options.getCachedData = (name, app, ctx) => {
        $firebaseReads?.keys.add(name)
        return ready() ? getCachedData?.(name, app, ctx) : undefined
      }
    }

    // Nuxt can retain the previous value while a new key is pending.
    return ({ data, status }) => ({
      data: computed({
        get: () => ready() && status.value === 'success' ? data.value : undefined,
        set: value => { data.value = value },
      }),
    })
  },
})

export const useFirebaseFetch = createUseFetch({ addons: [authenticated], dedupe: 'defer' })
