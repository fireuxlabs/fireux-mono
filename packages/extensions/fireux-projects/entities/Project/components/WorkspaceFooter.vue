<!-- packages/extensions/fireux-projects/entities/Project/components/WorkspaceFooter.vue -->
<template>
  <footer>
    <ClientOnly>
      <UUser v-if="project" :name="project.name" />
      <UUser v-if="ready" :name="user && !user.isAnonymous ? user.displayName || 'Signed in' : 'Guest'" />
      <UProgress v-else aria-label="Loading account" />
    </ClientOnly>
    <UButton to="/account" label="Account" variant="link" />
  </footer>
</template>

<script setup lang="ts">
const { auth: { user, ready }, projectDetail: { data: project } } = useProjectWorkspace()
</script>
