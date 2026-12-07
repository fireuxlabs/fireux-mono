<!-- projects/misebox/misebox-app/app/pages/kitchens/[id].vue -->
<template>
  <div />
</template>

<script setup lang="ts">
import { useKitchenWorkspace } from 'fireux-kitchens/useKitchenWorkspace'

definePageMeta({ layout: { name: 'workspace', props: { useEntityWorkspace: useKitchenWorkspace } } })
</script>
