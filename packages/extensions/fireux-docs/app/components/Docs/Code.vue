<!-- packages/extensions/fireux-docs/app/components/Docs/Code.vue -->
<template>
  <pre class="docs-code"><code>{{ code }}</code></pre>
</template>

<script setup lang="ts">
defineProps<{ code: string }>()
</script>

<style scoped>
.docs-code {
  overflow-x: auto;
  padding: calc(var(--spacing) * 4);
  border-radius: var(--ui-radius);
  background: var(--ui-bg-muted);
  color: var(--ui-text);
  white-space: pre;
}
</style>
