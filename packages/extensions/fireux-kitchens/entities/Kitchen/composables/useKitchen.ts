// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchen.ts
import type { MaybeRefOrGetter } from 'vue'

export function useKitchen(id: MaybeRefOrGetter<string | undefined>) {
  const detail = useKitchenDetail(id)

  return { detail }
}

function useKitchenDetail(kitchenId: MaybeRefOrGetter<string | undefined>) {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const id = computed(() => toValue(kitchenId))
  const encodedId = computed(() => encodeURIComponent(id.value ?? ''))

  const { data, status, error } = useFetch(() => `/api/kitchen/${encodedId.value}/detail` as const, {
    $fetch: $firebaseFetch,
    key: () => `kitchen:detail:${uid.value ?? ''}:${encodedId.value}`,
    server: false,
    serialize: false,
    enabled: () => !!uid.value && !!id.value && id.value !== '.' && id.value !== '..',
    dedupe: 'defer',
  })

  return {
    data: computed(() => {
      const current = data.value
      return uid.value && id.value && status.value === 'success' && current?.id === id.value
        ? current
        : undefined
    }),
    status,
    error,
  }
}
