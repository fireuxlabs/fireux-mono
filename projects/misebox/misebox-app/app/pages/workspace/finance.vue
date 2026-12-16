<!-- projects/misebox/misebox-app/app/pages/workspace/finance.vue -->
<template>
  <KitchenShiftBook book="finance" v-if="scopeKey" :key="scopeKey" />
  <KitchenWorkspaceRecovery v-else />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const { scopeKey } = useKitchenWorkspace()
</script>
