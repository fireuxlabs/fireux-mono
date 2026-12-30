// packages/core/fireux-core/entities/App/composables/useApp.ts
export function useApp() {
  function read() {
    return useFetch('/api/app', { key: 'app:collection', credentials: 'omit', retry: 0 })
  }

  return { read }
}
