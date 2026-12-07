<!-- projects/misebox/misebox-app/app/pages/workspace.vue -->
<template>
  <NuxtPage />
</template>

<script setup lang="ts">
import { kitchenWorkspaceProps } from '~/composables/useWorkspaceKitchenId'

definePageMeta({
  layout: { name: 'workspace', props: kitchenWorkspaceProps },
})
</script>
