<!-- projects/misebox/misebox-app/app/pages/workspace/equipment.vue -->
<template>
  <KitchenShiftBook book="equipment" v-if="scopeKey" :key="scopeKey" />
  <KitchenWorkspaceRecovery v-else />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const { scopeKey } = useKitchenWorkspace()
</script>
