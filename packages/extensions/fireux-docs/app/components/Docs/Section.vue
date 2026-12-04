<!-- packages/extensions/fireux-docs/app/components/Docs/Section.vue -->
<template>
  <section class="docs-section">
    <h2>{{ title }}</h2>
    <slot />
  </section>
</template>

<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<style scoped>
.docs-section {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: calc(var(--spacing) * 4);
}

.docs-section h2 {
  color: var(--ui-text-highlighted);
  font-size: 1.25rem;
  font-weight: 600;
}
</style>
