<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <main>{{ message }}</main>
</template>

<script setup lang="ts">
import { useWorkspace } from '../composables/useWorkspace'

const { useEntityWorkspace = useWorkspace } = defineProps<{ useEntityWorkspace?: () => string }>()
const message = useEntityWorkspace()
</script>
