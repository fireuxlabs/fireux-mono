// packages/core/fireux-core/entities/AppUser/composables/useAppUser.ts
export function useAppUser() {
  const { $firebaseFetch } = useNuxtApp()

  function create(signal?: AbortSignal) {
    return $firebaseFetch('/api/app-user', {
      method: 'POST',
      signal,
    })
  }

  return { create }
}
