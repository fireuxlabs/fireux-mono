<template>
  <UCard>
    <template #header>
      <h2>{{ kitchen.name }}</h2>
    </template>
    <p v-if="kitchen.description">{{ kitchen.description }}</p>
  </UCard>
</template>

<script setup lang="ts">
defineProps<{ kitchen: { name: string; description?: string } }>()
</script>
