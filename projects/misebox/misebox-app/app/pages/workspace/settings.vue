<!-- projects/misebox/misebox-app/app/pages/workspace/settings.vue -->
<template>
  <UPageHeader v-if="scopeKey" title="Settings" />
  <KitchenWorkspaceRecovery v-else />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const { scopeKey } = useKitchenWorkspace()
</script>
