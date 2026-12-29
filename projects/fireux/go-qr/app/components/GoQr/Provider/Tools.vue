<!-- projects/fireux/go-qr/app/components/GoQr/Provider/Tools.vue -->
<template>
  <GoQrProviderToolsUrl v-if="tool === 'url'" :tool="payload" />
  <GoQrProviderToolsText v-else-if="tool === 'text'" :tool="payload" />
  <GoQrProviderToolsComingSoon v-else :name="title || 'Document'" />
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })
defineProps<{
  tool: string
  payload?: Record<string, unknown> | null
  title?: string
}>()
</script>
