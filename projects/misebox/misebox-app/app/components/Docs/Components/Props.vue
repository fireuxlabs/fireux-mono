<template>
  <UCard>
    <template #header><h2>Props</h2></template>
    <UTable :data="props" />
  </UCard>
</template>

<script setup lang="ts">
defineProps<{ props: { prop: string; type: string; required: string; description: string }[] }>()
</script>
