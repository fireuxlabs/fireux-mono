<!-- projects/misebox/misebox-app/app/pages/kitchens/[id].vue -->
<template>
  <NuxtPage />
</template>

<script setup lang="ts">
import { kitchenWorkspaceProps } from '~/utils/kitchen-workspace'

definePageMeta({
  layout: { name: 'workspace', props: { ...kitchenWorkspaceProps, entityFromRoute: true } },
})
</script>
