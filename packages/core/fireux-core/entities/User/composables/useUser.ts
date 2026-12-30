// packages/core/fireux-core/entities/User/composables/useUser.ts
export function useUser() {
  function read() {
    return useFetch('/api/user', { key: 'user:collection', credentials: 'omit', retry: 0 })
  }

  return { read }
}
