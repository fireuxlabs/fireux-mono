<!-- projects/misebox/misebox-app/app/pages/workspace/settings.vue -->
<template>
  <WorkspaceKitchen :key="user?.uid">
    <UAlert v-if="error" color="error" title="Could not load your Kitchen settings.">
      <template #actions><UButton label="Try again" @click="refresh()" /></template>
    </UAlert>
    <div v-else-if="kitchen && kitchen.id === entityId" :key="kitchen.id" class="workspace-page">
      <UPageHeader title="Settings" :description="kitchen.name" />
      <KitchenWorkspaceCurrency :currency="kitchen.identity?.currency" />
      <UPageCard title="Public Menus" description="Manage the venue name, directory listing and translation preference.">
        <template #footer><KitchenWorkspaceMenuSettings /></template>
      </UPageCard>
    </div>
    <UProgress v-else aria-label="Loading Kitchen settings" />
  </WorkspaceKitchen>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Settings', icon: 'i-lucide-settings', order: 120 },
})

const { user } = useAuth()
const { entityId } = useWorkspace()
const { data: kitchen, error, refresh } = useKitchen().read(entityId)
</script>
