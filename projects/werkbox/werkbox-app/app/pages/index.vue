<!-- projects/werkbox/werkbox-app/app/pages/index.vue -->
<template>
  <ClientOnly>
    <AgencyWorkspace />
  </ClientOnly>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
</script>
