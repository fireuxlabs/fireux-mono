<!-- packages/extensions/fireux-workspace/app/components/Workspace/Navigation.vue -->
<template>
  <UNavigationMenu :items="[overview]" orientation="vertical" aria-label="Workspace" />
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{ overview: NavigationMenuItem }>()
</script>
