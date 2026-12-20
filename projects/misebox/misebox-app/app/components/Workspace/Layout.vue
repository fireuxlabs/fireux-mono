<!-- projects/misebox/misebox-app/app/components/Workspace/Layout.vue -->
<template>
  <UDashboardGroup unit="rem">
    <KitchenWorkspaceSidebar />
    <UDashboardPanel>
      <template #header><UDashboardNavbar title="Workspace" /></template>
      <template #body>
        <main v-if="!currentRoute.meta.requiresKitchen || kitchenKey" :key="kitchenKey">
          <slot />
        </main>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
useHead({ bodyAttrs: { class: 'misebox-workspace' } })

const { currentRoute } = useRouter()
const { uid } = useAuth()
const { kitchenDetail } = useKitchenWorkspace()
const kitchenKey = computed(() => currentRoute.value.meta.requiresKitchen && uid.value && kitchenDetail.data.value
  ? JSON.stringify([uid.value, kitchenDetail.data.value.id])
  : undefined)
</script>
