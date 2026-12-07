<!-- projects/fireux/fireux-app/app/layouts/workspace.vue -->
<template>
  <WorkspaceLayout :entity="project">
    <template #navigation>
      <UNavigationMenu :items="navigation" orientation="vertical" aria-label="Workspace sections" />
    </template>
    <nav aria-label="Workspace navigation">
      <UButton to="/projects" label="My projects" color="neutral" variant="outline" />
    </nav>
    <slot />
  </WorkspaceLayout>
</template>

<script setup lang="ts">
import WorkspaceLayout from 'fireux-workspace/layouts/workspace.vue'

const { id: param } = useRouter().currentRoute.value.params
const id = typeof param === 'string' ? param : undefined
const { project: { data: project } } = useProjectWorkspace(id)
const home = `/projects/${encodeURIComponent(id ?? '')}`
const navigation = [
  { label: 'Overview', to: home, exact: true },
  { label: 'Ecosystems', to: `${home}/ecosystems`, exact: true },
]
</script>
