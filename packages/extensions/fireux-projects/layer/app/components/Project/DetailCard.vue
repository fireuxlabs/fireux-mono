<template>
  <UCard>
    <template #header>
      <h2>{{ project.name }}</h2>
    </template>
    <p v-if="project.description">{{ project.description }}</p>
  </UCard>
</template>

<script setup lang="ts">
defineProps<{ project: { name: string; description?: string } }>()
</script>
