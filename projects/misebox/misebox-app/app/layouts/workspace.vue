<!-- projects/misebox/misebox-app/app/layouts/workspace.vue -->
<template>
  <WorkspaceLayout>
    <template #navigation>
      <KitchenNavigation v-if="selectedEntity" :kitchen-id="selectedEntity.id" />
      <WorkspaceNavigation v-else overview-to="/workspace" :items="[]" />
    </template>
    <template #switcher>
      <USelect
        v-if="tabs.length"
        :model-value="selectedId"
        :items="tabs"
        aria-label="Switch Kitchen"
        @update:model-value="switchKitchen"
      />
    </template>
    <slot />
  </WorkspaceLayout>
</template>

<script setup lang="ts">
import WorkspaceLayout from 'fireux-workspace/layouts/workspace.vue'

const route = useRoute()
const { selectedId, selectedEntity, tabs } = provideKitchenWorkspace()
const routeKitchenId = computed(() => route.path.startsWith('/kitchens/') && typeof route.params.id === 'string'
  ? route.params.id
  : undefined)

watch([routeKitchenId, tabs], ([id]) => {
  if (id) selectedId.value = id
}, { immediate: true })

async function switchKitchen(id: string) {
  if (routeKitchenId.value) {
    await navigateTo(`/kitchens/${encodeURIComponent(id)}`)
  } else {
    selectedId.value = id
  }
}
</script>
