<!-- packages/extensions/fireux-workspace/app/components/Layouts/Workspace/index.vue -->
<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar :as="{ root: 'header', title: 'h1' }" :title="entity?.name ?? 'Workspace'" />
    </template>
    <template #body>
      <main>
        <slot />
      </main>
    </template>
  </UDashboardPanel>
</template>

<script setup lang="ts">
defineProps<{ entity?: { name: string } }>()
</script>
