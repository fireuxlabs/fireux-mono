<template>
  <ClientOnly>
    <ProjectDetail :project-detail="projectDetail" />
  </ClientOnly>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })

const { projectDetail } = useProjectWorkspace('enter')
</script>
