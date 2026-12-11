// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchen.ts
import { doc, onSnapshot, type DocumentData } from 'firebase/firestore'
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
  const config = useRuntimeConfig().public
  const firestore = import.meta.client && config.firebaseClient ? useFirestoreClient() : undefined
  const document = shallowRef<DocumentData & { name: string; description: string }>()
  const liveError = shallowRef<unknown>()

  const { data, status, error } = useFetch(() => `/api/kitchen/${encodedId.value}/detail` as const, {
    $fetch: $firebaseFetch,
    key: () => `kitchen:detail:${uid.value ?? ''}:${encodedId.value}`,
    server: false,
    serialize: false,
    pick: ['id', 'editingAvailable', 'menuAvailable', 'publicMenuAvailable', 'servicesAvailable', 'ordersAvailable'],
    enabled: () => !!uid.value && !!id.value && id.value !== '.' && id.value !== '..',
    dedupe: 'defer',
  })

  const authorized = computed(() => {
    const current = data.value
    return uid.value && id.value && status.value === 'success' && current?.id === id.value
      ? current
      : undefined
  })
  const authorizedId = computed(() => authorized.value?.id)

  if (import.meta.client && firestore) {
    watch([uid, authorizedId], ([account, target], _previous, onCleanup) => {
      document.value = undefined
      liveError.value = undefined
      if (!account || !target) return

      let active = true
      const unsubscribe = onSnapshot(doc(firestore, 'kitchens', target), { includeMetadataChanges: true }, (snapshot) => {
        if (!active || snapshot.metadata.fromCache || snapshot.metadata.hasPendingWrites) return

        const fields = snapshot.data()
        if (!fields || typeof fields.name !== 'string' || !fields.name.trim() || typeof fields.description !== 'string') {
          document.value = undefined
          liveError.value = new Error('Kitchen data is unavailable.')
          return
        }

        document.value = { ...fields, name: fields.name, description: fields.description }
        liveError.value = undefined
      }, (cause) => {
        if (!active) return
        document.value = undefined
        liveError.value = cause
      })
      onCleanup(() => {
        active = false
        unsubscribe()
      })
    }, { immediate: true, flush: 'sync' })
  }

  const kitchen = computed(() => authorized.value && document.value
    ? { ...document.value, ...authorized.value }
    : undefined)
  const liveName = computed(() => kitchen.value?.name)

  return {
    data: kitchen,
    status: computed(() => {
      if (liveError.value) return 'error'
      return authorized.value && !document.value ? 'pending' : status.value
    }),
    error: computed(() => liveError.value ?? error.value),
    editName() {
      const toast = useToast()
      const draft = ref<string>()
      const saving = ref(false)
      const error = ref('')
      let pending: string | undefined
      let request: AbortController | undefined

      function clearEdit() {
        if (request) {
          request.abort()
          toast.add({ title: 'Kitchen name save was interrupted.', color: 'error' })
        }
        request = undefined
        pending = undefined
        draft.value = undefined
        saving.value = false
        error.value = ''
      }

      watch([uid, id], clearEdit, { flush: 'sync' })
      onScopeDispose(clearEdit)
      watch(liveName, (name) => {
        if (!saving.value && draft.value?.trim() === name) draft.value = undefined
      })

      async function rename(value: string) {
        if (!uid.value || !kitchen.value?.editingAvailable) return

        draft.value = value
        const name = value.trim()
        if (!name || name.length > 80) {
          pending = undefined
          error.value = 'Enter a kitchen name of up to 80 characters.'
          return
        }

        error.value = ''
        pending = name
        if (request) return

        const controller = new AbortController()
        const target = encodedId.value
        let persisted: string | undefined
        request = controller
        try {
          while (pending !== undefined && !controller.signal.aborted) {
            const next = pending
            pending = undefined
            const current = kitchen.value
            if (!current?.editingAvailable) {
              error.value = 'Kitchen name editing is unavailable.'
              break
            }
            if (next === persisted) continue

            saving.value = true
            try {
              const updated = await $firebaseFetch(`/api/kitchen/${target}/update` as const, {
                method: 'PATCH',
                body: { name: next },
                signal: controller.signal,
              })
              if (!controller.signal.aborted && updated.name !== undefined) persisted = updated.name
            } catch {
              if (!controller.signal.aborted && draft.value?.trim() === next) {
                error.value = 'Could not save the Kitchen name.'
              }
            }
          }
        } finally {
          if (request === controller) {
            request = undefined
            saving.value = false
            if (draft.value?.trim() === liveName.value) draft.value = undefined
          }
        }
      }

      return { name: computed(() => draft.value ?? kitchen.value?.name ?? ''), saving, error, rename }
    },
  }
}
