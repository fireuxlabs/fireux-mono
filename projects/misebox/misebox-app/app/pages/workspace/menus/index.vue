<!-- projects/misebox/misebox-app/app/pages/workspace/menus/index.vue -->
<template>
  <KitchenMenuCollection v-if="scopeKey" :key="scopeKey" />
  <KitchenWorkspaceRecovery v-else />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const { scopeKey } = useKitchenWorkspace()
</script>
