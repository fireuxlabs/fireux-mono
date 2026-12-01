<template>
  <UCard>
    <template #header><h2>Usage</h2></template>
    <pre><code>{{ usage }}</code></pre>
  </UCard>
</template>

<script setup lang="ts">
defineProps<{ usage: string }>()
</script>
