<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Detail.vue -->
<template>
  <UPageHeader v-if="kitchen && kitchenDetail" :title="kitchen.name" :description="kitchen.description" />
  <KitchenCard v-else-if="kitchen" :kitchen="kitchen" />
  <UAlert v-else-if="error" color="error" title="Could not load the Kitchen.">
    <template #actions><UButton label="Retry" @click="refresh()" /></template>
  </UAlert>
  <UProgress v-else-if="kitchenDetail || !ready || uid" />
  <UEmpty v-else title="Sign in to view this Kitchen" />
</template>

<script setup lang="ts">
const { id, kitchenDetail } = defineProps<{
  id?: string
  kitchenDetail?: ReturnType<ReturnType<typeof useKitchen>['detail']>
}>()
const { ready, uid } = useAuth()
const { data: kitchen, error, refresh } = kitchenDetail ?? useKitchen().detail(() => id)
</script>
