// packages/core/fireux-core/app/App/composables/useAppDetail.ts
/** Share the running App projection across its views and shell. */
export function useAppDetail() {
  return useFetch('/api/app/detail', {
    key: 'app-detail',
    retry: 0,
    onResponse: useDataSource('app-detail-source'),
  })
}
