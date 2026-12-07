<!-- packages/extensions/fireux-workspace/app/components/Workspace/Navigation.vue -->
<template>
  <UNavigationMenu aria-label="Workspace navigation" orientation="vertical" :items="navigation" />
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const props = defineProps<{ overviewTo: string; items: NavigationMenuItem[] }>()
const navigation = computed(() => [
  { label: 'Overview', to: props.overviewTo, exact: true },
  ...props.items,
])
</script>
