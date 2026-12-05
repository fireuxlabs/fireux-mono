// packages/core/fireux-core/app/Ecosystem/composables/useEcosystem.ts
/** Share the configured public Ecosystem across its consumers. */
export function useEcosystem() {
  return useFetch('/api/ecosystem/detail', {
    key: 'ecosystem-detail',
    retry: 0,
    onResponse: useDataSource('ecosystem-detail-source'),
  })
}
