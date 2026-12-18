<!-- projects/misebox/misebox-app/app/components/WorkspaceLayout.vue -->
<template>
  <UDashboardGroup unit="rem">
    <KitchenWorkspaceSidebar />
    <UDashboardPanel>
      <template #header><UDashboardNavbar title="Workspace" /></template>
      <template #body>
        <main :key="kitchenKey">
          <KitchenWorkspaceRecovery v-if="currentRoute.meta.requiresKitchen && !kitchenKey" />
          <slot v-else />
        </main>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
useHead({ bodyAttrs: { class: 'misebox-workspace' } })

const { currentRoute } = useRouter()
const { auth: { uid }, kitchenId } = useKitchenWorkspace()
const kitchenKey = computed(() => uid.value && kitchenId.value
  ? JSON.stringify([uid.value, kitchenId.value])
  : undefined)
</script>
