// packages/core/fireux-core/entities/AppUser/composables/useAppUser.ts
export function useAppUser() {
  function read() {
    return useFetch('/api/app-user', { key: 'app-user:collection', credentials: 'omit', retry: 0 })
  }

  return { read }
}
