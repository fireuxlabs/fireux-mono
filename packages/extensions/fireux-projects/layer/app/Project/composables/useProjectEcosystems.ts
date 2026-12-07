// packages/extensions/fireux-projects/layer/app/Project/composables/useProjectEcosystems.ts
export function useProjectEcosystems(id?: string) {
  const { $firebaseFetch } = useNuxtApp()
  const auth = useAuth()
  const uid = auth?.accountId.value
  const path = `/api/project/${encodeURIComponent(id ?? '')}/ecosystems` as const
  return useFetch(path, {
    $fetch: $firebaseFetch,
    key: `${uid ?? ''}:${path}`,
    server: false,
    serialize: false,
    enabled: () => Boolean(id && uid && uid === auth?.accountId.value),
    watch: false,
    dedupe: 'defer',
  })
}
