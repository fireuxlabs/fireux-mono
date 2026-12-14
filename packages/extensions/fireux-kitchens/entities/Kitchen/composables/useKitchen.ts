// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchen.ts
import { doc } from 'firebase/firestore'
import { isCurrency } from 'fireux-core/currency'
import type { MaybeRefOrGetter } from 'vue'
import { useDocument } from 'vuefire'
import type { Kitchen } from '../server/kitchen.model'

type KitchenChanges = Partial<Kitchen>

export function useKitchen(kitchenId: MaybeRefOrGetter<string | undefined>) {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const id = computed(() => toValue(kitchenId))
  const path = computed(() => `/api/kitchen/${encodeURIComponent(id.value ?? '')}` as const)
  const config = useRuntimeConfig().public
  const firestore = import.meta.client && config.firebaseClient ? useFirestoreClient() : undefined

  const access = useFetch(() => `${path.value}/detail` as const, {
    $fetch: $firebaseFetch,
    key: () => `kitchen:detail:${uid.value ?? ''}:${id.value ?? ''}`,
    server: false,
    serialize: false,
    pick: ['id'],
    enabled: () => !!uid.value && !!id.value && id.value !== '.' && id.value !== '..',
    dedupe: 'defer',
  })
  const source = computed(() => {
    const target = id.value
    return firestore && uid.value && target &&
      access.status.value === 'success' && access.data.value?.id === target
      ? doc(firestore, 'kitchens', target)
      : null
  })
  // VueFire registers a server-prefetch hook during setup. Bind the browser
  // subscription after hydration so both renders share the same Vue ID scope.
  const subscribe = () => useDocument(source, { reset: true, maxRefDepth: 0 })
  const live = shallowRef<ReturnType<typeof subscribe>>()
  onMounted(() => {
    if (!firestore) return
    const document = subscribe()
    live.value = document
    watch(source, () => { document.error.value = undefined }, { flush: 'sync' })
  })

  const data = computed(() => {
    const fields = live.value?.data.value
    if (!source.value || live.value?.error.value || typeof fields?.name !== 'string' ||
      !fields.name.trim() || typeof fields.description !== 'string') return

    return {
      id: source.value.id,
      name: fields.name,
      description: fields.description,
      currency: isCurrency(fields.currency) ? fields.currency : undefined,
      visible: fields.visible === true,
    }
  })
  const error = computed(() => live.value?.error.value ?? access.error.value ??
    (source.value && live.value && !live.value.pending.value && !data.value ? new Error('Kitchen data is unavailable.') : undefined))
  const status = computed(() => {
    if (error.value) return 'error'
    if (access.status.value === 'success' && !data.value) return 'pending'
    return access.status.value
  })

  return {
    data,
    status,
    error,
    update(changes: KitchenChanges, signal?: AbortSignal) {
      if (!source.value || !data.value) throw new Error('Kitchen editing is unavailable.')
      return $firebaseFetch(`${path.value}/update` as const, { method: 'PATCH', body: changes, signal })
    },
  }
}
