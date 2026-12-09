<!-- projects/fireux/fireux-app/app/pages/workspace/index.vue -->
<template>
  <ProjectWorkspaceDetail v-if="id" :key="id" :id="id" />
</template>

<script setup lang="ts">
const { appUser: { detail: { data } } } = useWorkspace()
const id = computed(() => data.value?.myProjects[0])
</script>
