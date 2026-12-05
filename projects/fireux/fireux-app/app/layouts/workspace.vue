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
const { id: param } = useRouter().currentRoute.value.params
const id = typeof param === 'string' ? param : undefined
const { project: { data: project } } = useProjectWorkspace(id)
const home = `/projects/${encodeURIComponent(id ?? '')}`
const navigation = [
  { label: 'Overview', to: home, exact: true },
  { label: 'Ecosystems', to: `${home}/ecosystems`, exact: true },
]
</script>
