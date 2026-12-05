<!-- projects/misebox/baeren-ringgenberg/native/app/layouts/workspace.vue -->
<template>
  <UDashboardGroup>
    <UDashboardSidebar>
      <template #header>
        <ULink to="/">
          <AppWordmark />
        </ULink>
      </template>
    </UDashboardSidebar>
    <LayoutsWorkspace :entity="kitchen">
      <slot />
    </LayoutsWorkspace>
  </UDashboardGroup>
</template>

<script setup lang="ts">
const id = useRouter().currentRoute.value.params.id
const { kitchen: { data: kitchen } } = useKitchenWorkspace(typeof id === 'string' ? id : undefined)
</script>
