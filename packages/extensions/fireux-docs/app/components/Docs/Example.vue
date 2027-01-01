<!-- packages/extensions/fireux-docs/app/components/Docs/Example.vue -->
<template>
  <div class="docs-example">
    <h3 v-if="title">{{ title }}</h3>
    <div class="preview">
      <slot />
    </div>
    <details v-if="code">
      <summary>
        <UIcon name="i-lucide-code-xml" aria-hidden="true" />
        Vue source
        <UIcon class="chevron" name="i-lucide-chevron-down" aria-hidden="true" />
      </summary>
      <DocsCode :code="code" />
    </details>
  </div>
</template>

<script setup lang="ts">
defineProps<{ title?: string; code?: string }>()
</script>

<style scoped>
.docs-example {
  min-inline-size: 0;
  border: 1px solid var(--ui-border);
  border-radius: calc(3 * var(--ui-radius));
  background: var(--ui-bg);
}

.docs-example h3 {
  padding: 1rem 1.25rem;
  color: var(--ui-text-highlighted);
  font-weight: 600;
}

.preview {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  padding: clamp(.875rem, 2vw, 1.5rem);
  border-radius: inherit;
  background: var(--ui-bg-muted);
}

.preview :slotted(.example-grid) {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 21rem), 1fr));
  align-items: start;
  gap: 1rem;
}

.preview :slotted(.example-index) {
  inline-size: 100%;
  contain: paint;
  padding: .25rem;
}

.preview :deep(.example-index [role="dialog"][data-state="open"]) {
  z-index: 1;
  pointer-events: auto;
}

.preview :deep(.example-index [data-slot="close"]) {
  min-width: 2.75rem;
  min-height: 2.75rem;
  justify-content: center;
}

summary {
  display: flex;
  align-items: center;
  gap: .5rem;
  min-block-size: 2.75rem;
  padding-inline: 1rem;
  color: var(--ui-text-toned);
  font-size: var(--text-sm);
  font-weight: 500;
  cursor: pointer;
}

summary::-webkit-details-marker { display: none; }
summary:hover, details[open] summary { color: var(--ui-text-highlighted); }
summary:focus-visible { outline: 2px solid var(--ui-primary); }
.chevron { margin-inline-start: auto; }
details[open] .chevron { rotate: 180deg; }
</style>
