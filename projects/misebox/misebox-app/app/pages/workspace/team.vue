<!-- projects/misebox/misebox-app/app/pages/workspace/team.vue -->
<template>
  <KitchenShiftBook book="team" v-if="scopeKey" :key="scopeKey" />
  <KitchenWorkspaceRecovery v-else />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const { scopeKey } = useKitchenWorkspace()
</script>
