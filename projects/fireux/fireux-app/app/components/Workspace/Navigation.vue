<!-- projects/fireux/fireux-app/app/components/Workspace/Navigation.vue -->
<template>
  <UNavigationMenu :items="[overview, ...navigation]" orientation="vertical" aria-label="Workspace" />
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{ overview: NavigationMenuItem }>()

const navigation = [
  { label: 'Ecosystems', icon: 'i-lucide-network', to: '/workspace/ecosystems' },
]
</script>
