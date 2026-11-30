<template>
  <template v-if="data">
    <p v-if="data.source === 'dishes'">Showing a saved dish from the historical catalogue.</p>
    <ItemDetailCard :item="data.item" />
    <ItemForm
      v-if="data.editingAvailable && editing"
      :kitchen-id="kitchenId"
      :item="data.item"
      @saved="applyUpdate"
      @cancel="editing = false"
    />
    <div v-else-if="data.editingAvailable">
      <UButton label="Edit item" color="neutral" variant="outline" @click="editing = true" />
    </div>
  </template>
  <UEmpty v-else-if="error?.statusCode === 404" title="Item not found" />
  <UAlert v-else-if="error" color="error" variant="subtle" title="Could not load this item." />
  <UAlert v-else-if="!ready && authError" color="error" variant="subtle" :title="authError" />
  <UEmpty v-else-if="!ready || user" loading :title="ready ? 'Loading item…' : 'Checking sign-in…'" />
  <UEmpty v-else title="Sign in to view this item." />
</template>

<script setup lang="ts">
import type { InternalApi } from 'nitropack/types'

const props = defineProps<{ kitchenId: string; itemId: string }>()
const session = useAuth()
const authError = session?.error
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, error } = useAuthRead(
  `/api/kitchen/${encodeURIComponent(props.kitchenId)}/items/${encodeURIComponent(props.itemId)}/detail`,
)
const editing = ref(false)

watch(user, () => { editing.value = false }, { flush: 'sync' })

function applyUpdate(item: InternalApi['/api/kitchen/:id/items/:itemId/update']['patch']) {
  if (data.value?.item.id !== item.id) return
  data.value = { ...data.value, item }
  editing.value = false
}
</script>
