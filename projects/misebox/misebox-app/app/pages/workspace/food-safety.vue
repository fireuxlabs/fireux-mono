<!-- projects/misebox/misebox-app/app/pages/workspace/food-safety.vue -->
<template>
  <KitchenShiftBook book="safety" v-if="scopeKey" :key="scopeKey" />
  <KitchenWorkspaceRecovery v-else />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const { scopeKey } = useKitchenWorkspace()
</script>
