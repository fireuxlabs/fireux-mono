<template>
  <UCard>
    <template #header><h2>Source files</h2></template>
    <ul>
      <li v-for="file in files" :key="file"><code>{{ file }}</code></li>
    </ul>
  </UCard>
</template>

<script setup lang="ts">
defineProps<{ files: string[] }>()
</script>
