<!-- packages/extensions/fireux-docs/app/components/Docs/Example.vue -->
<template>
  <div class="docs-example">
    <h3 v-if="title">{{ title }}</h3>
    <div class="docs-example-preview">
      <slot />
    </div>
    <DocsCode v-if="code" :code="code" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ title?: string; code?: string }>()
</script>

<style scoped>
.docs-example {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: calc(var(--spacing) * 3);
}

.docs-example h3 {
  color: var(--ui-text-highlighted);
  font-weight: 600;
}

.docs-example-preview {
  padding: calc(var(--spacing) * 4);
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius);
}
</style>
