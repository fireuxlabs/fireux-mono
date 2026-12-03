<!-- packages/extensions/fireux-kitchens/app/components/Kitchen/Detail.vue -->
<template>
  <KitchenEdit
    v-if="data?.editingAvailable && editing"
    :kitchen="data"
    :editing-available="data.editingAvailable"
    @saved="applyChanges"
    @cancel="editing = false"
  />
  <KitchenDetailCard v-else-if="data" :kitchen="data">
    <template v-if="data.editingAvailable" #actions>
      <UButton label="Edit Kitchen" color="neutral" variant="outline" @click="editing = true" />
    </template>
  </KitchenDetailCard>
</template>

<script setup lang="ts">
import type { InternalApi } from 'nitropack/types'

type KitchenChanges = InternalApi['/api/kitchen/:id/update']['patch']

const props = defineProps<{ id?: string }>()
const { data } = useKitchen(props.id)
const editing = ref(false)

watch(() => data.value?.id, () => {
  editing.value = false
}, { flush: 'sync' })

function applyChanges(changes: KitchenChanges) {
  if (data.value) data.value = { ...data.value, ...changes }
  editing.value = false
}
</script>
