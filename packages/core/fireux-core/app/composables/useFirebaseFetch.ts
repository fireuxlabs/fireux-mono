// packages/core/fireux-core/app/composables/useFirebaseFetch.ts
export const useFirebaseFetch = createUseFetch(({ dedupe = 'defer' }) => ({
  $fetch: useNuxtApp().$firebaseFetch,
  server: false,
  serialize: false,
  dedupe,
}))
