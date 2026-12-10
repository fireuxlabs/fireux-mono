<!-- projects/fireux/fireux-app/app/pages/workspace/index.vue -->
<template>
  <ProjectWorkspaceDetail v-if="id" :key="id" :id="id" />
</template>

<script setup lang="ts">
const { appUser: { detail: { data } } } = useWorkspace()
const id = computed(() => {
  const membership = data.value
  if (membership?.primaryWorkspace?.type === 'project') return membership.primaryWorkspace.id
  return membership?.myWorkspaces.find(reference => reference.type === 'project')?.id
})
</script>
