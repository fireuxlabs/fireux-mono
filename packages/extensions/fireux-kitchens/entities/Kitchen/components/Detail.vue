<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Detail.vue -->
<template>
  <UPageHeader v-if="kitchen && workspace" :title="kitchen.name" :description="kitchen.description" />
  <KitchenCard v-else-if="kitchen" :kitchen="kitchen" />
  <UAlert v-else-if="error" color="error" title="Could not load the Kitchen.">
    <template #actions><UButton label="Retry" @click="refresh()" /></template>
  </UAlert>
  <UProgress v-else-if="status === 'pending' || (!workspace && user === undefined)" />
  <UEmpty v-else-if="!workspace && user === null" title="Sign in to view this Kitchen" />
</template>

<script setup lang="ts">
const { id, workspace } = defineProps<{ id?: string, workspace?: boolean }>()
const { user } = useAuth()
const { kitchen, status, error, refresh } = workspace ? useKitchenWorkspace() : useKitchen(() => id)
</script>
