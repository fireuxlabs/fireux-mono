<!-- projects/fireux/fireux-app/app/layouts/workspace.vue -->
<template>
  <UDashboardGroup>
    <UDashboardSidebar>
      <template #header>
        <ULink to="/">
          <AppWordmark />
        </ULink>
      </template>
      <UNavigationMenu :items="navigation" orientation="vertical" aria-label="Workspace sections" />
    </UDashboardSidebar>
    <LayoutsWorkspace :entity="project">
      <nav aria-label="Workspace navigation">
        <UButton to="/projects" label="My projects" color="neutral" variant="outline" />
      </nav>
      <slot />
    </LayoutsWorkspace>
  </UDashboardGroup>
</template>

<script setup lang="ts">
const route = useRoute()
const { data: project } = useProject()
const navigation = computed(() => {
  const home = `/projects/${encodeURIComponent(String(route.params.id))}`
  return [
    { label: 'Overview', to: home, exact: true },
    { label: 'Ecosystems', to: `${home}/ecosystems`, exact: true },
  ]
})
</script>
