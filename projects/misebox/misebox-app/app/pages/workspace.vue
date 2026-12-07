<!-- projects/misebox/misebox-app/app/pages/workspace.vue -->
<template>
  <div />
</template>

<script setup lang="ts">
import { useKitchenWorkspace } from 'fireux-kitchens/useKitchenWorkspace'

definePageMeta({
  alias: '/',
  layout: { name: 'workspace', props: { useEntityWorkspace: useKitchenWorkspace } },
})
</script>
