<!-- projects/misebox/misebox-app/app/pages/workspace/stock-and-purchasing.vue -->
<template>
  <KitchenShiftBook book="stock" v-if="scopeKey" :key="scopeKey" />
  <KitchenWorkspaceRecovery v-else />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const { scopeKey } = useKitchenWorkspace()
</script>
