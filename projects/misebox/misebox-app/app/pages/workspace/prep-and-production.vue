<!-- projects/misebox/misebox-app/app/pages/workspace/prep-and-production.vue -->
<template>
  <KitchenShiftBook book="prep" v-if="scopeKey" :key="scopeKey" />
  <KitchenWorkspaceRecovery v-else />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const { scopeKey } = useKitchenWorkspace()
</script>
