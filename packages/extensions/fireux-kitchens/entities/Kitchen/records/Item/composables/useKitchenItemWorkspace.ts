// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/composables/useKitchenItemWorkspace.ts
import type { MaybeRefOrGetter } from 'vue'
import type { KitchenItemChanges } from '../shared/item.model'

export function useKitchenItemWorkspace() {
  const { auth: { uid }, kitchenId } = useKitchenWorkspace()

  return {
    collection: () => useKitchenItemCollection(kitchenId),
    detail(itemId: MaybeRefOrGetter<string | undefined>) {
      const nuxtApp = useNuxtApp()
      const { data, editingAvailable, replaceItem, error } = useKitchenItemDetail(kitchenId, itemId)
      const scopeKey = computed(() => JSON.stringify([uid.value, kitchenId.value, toValue(itemId)]))
      const saving = ref(false)
      let request: AbortController | undefined

      function cancelSave() {
        request?.abort()
        request = undefined
        saving.value = false
      }

      watch(scopeKey, cancelSave, { flush: 'sync' })
      onScopeDispose(cancelSave)

      async function saveChanges(changes: Pick<KitchenItemChanges, 'name' | 'description' | 'item_kind' | 'available'>) {
        const kitchen = kitchenId.value
        const account = uid.value
        const item = data.value
        if (!editingAvailable.value || !account || !kitchen || !item || item.id !== toValue(itemId) || saving.value) {
          throw new Error('Kitchen Item editing is unavailable.')
        }

        const controller = new AbortController()
        request = controller
        saving.value = true
        const encodedKitchen = encodeURIComponent(kitchen)
        try {
          const updated = await nuxtApp.$firebaseFetch(`/api/kitchen/${encodedKitchen}/items/${encodeURIComponent(item.id)}/update` as const, {
            method: 'PATCH', body: changes, signal: controller.signal,
          })
          if (request !== controller) return
          replaceItem(updated)
          nuxtApp.runWithContext(() => clearNuxtData(`kitchen:item-collection:${account}:${encodedKitchen}`))
        } finally {
          if (request === controller) {
            request = undefined
            saving.value = false
          }
        }
      }

      return { data, error, editingAvailable, scopeKey, saving, saveChanges }
    },
  }
}
