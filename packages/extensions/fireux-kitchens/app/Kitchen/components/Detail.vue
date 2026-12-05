<!-- packages/extensions/fireux-kitchens/app/Kitchen/components/Detail.vue -->
<template>
  <KitchenEdit
    v-if="data?.editingAvailable && editing"
    :kitchen="data"
    :update="update"
    :saving="updating"
    @saved="editing = false"
    @cancel="editing = false"
    @vue:before-unmount="cancelUpdate"
  />
  <KitchenDetailCard v-else-if="data" :kitchen="data">
    <template v-if="data.editingAvailable" #actions>
      <UButton label="Edit Kitchen" color="neutral" variant="outline" @click="editing = true" />
    </template>
  </KitchenDetailCard>
</template>

<script setup lang="ts">
const props = defineProps<{ id?: string }>()
const { data, update, updating, cancelUpdate } = useKitchen({ id: props.id })
const editing = ref(false)

watch(() => data.value?.id, () => {
  editing.value = false
}, { flush: 'sync' })
</script>
