<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Detail.vue -->
<template>
  <KitchenCard v-if="kitchen" :kitchen="kitchen" />
  <UAlert v-else-if="error" color="error" title="Could not load the Kitchen." />
  <UProgress v-else-if="!ready || uid" />
  <UEmpty v-else title="Sign in to view this Kitchen" />
</template>

<script setup lang="ts">
const { id } = defineProps<{ id?: string }>()
const { ready, uid } = useAuth()
const kitchenDetail = useKitchen().detail(() => id)
const { data: kitchen, error } = kitchenDetail
</script>
