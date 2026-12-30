<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <UDashboardGroup unit="rem">
    <UDashboardSidebar class="workspace-sidebar" :ui="{ footer: 'flex-col items-stretch' }">
      <template #header>
        <NuxtLink :to="home"><AppWordmark /></NuxtLink>
      </template>
      <WorkspaceNavigation />
      <template #footer>
        <UUser v-if="identity" :to="home" :name="identity.name" :avatar="{ ...identity.avatar, alt: '' }" size="sm" />
        <UserPill />
      </template>
    </UDashboardSidebar>
    <UDashboardPanel>
      <template #header><UDashboardNavbar title="Workspace" /></template>
      <template #body><main><slot /></main></template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
const identity = useWorkspaceIdentity()
const { workspaceTo } = useWorkspace()
const home = computed(() => workspaceTo('/workspace'))
useHead({ bodyAttrs: { class: 'workspace-layout' } })
</script>
