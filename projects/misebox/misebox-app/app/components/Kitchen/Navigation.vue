<!-- projects/misebox/misebox-app/app/components/Kitchen/Navigation.vue -->
<template>
  <WorkspaceNavigation overview-to="/workspace" :items="items" />
</template>

<script setup lang="ts">
const props = defineProps<{ kitchenId: string }>()

const base = computed(() => `/kitchens/${encodeURIComponent(props.kitchenId)}`)
const items = computed(() => [
  { label: 'Items', to: `${base.value}/items` },
  { label: 'Menus', to: `${base.value}/menus` },
  { label: 'Services', to: `${base.value}/services` },
  { label: 'Orders', to: `${base.value}/orders` },
])
</script>
