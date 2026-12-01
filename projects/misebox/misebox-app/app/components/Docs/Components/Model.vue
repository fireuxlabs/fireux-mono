<template>
  <UCard>
    <template #header><h2>Model</h2></template>
    <pre><code>{{ model.trim() }}</code></pre>
  </UCard>
</template>

<script setup lang="ts">
defineProps<{ model: string }>()
</script>
