<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Detail.vue -->
<template>
  <KitchenDetailCard v-if="data" :kitchen="data">
    <template v-if="data.editingAvailable" #actions>
      <UButton label="Edit Kitchen" color="neutral" variant="outline" disabled />
    </template>
  </KitchenDetailCard>
</template>

<script setup lang="ts">
const props = defineProps<{ id?: string }>()
const { data } = useKitchen({ id: props.id })
</script>
