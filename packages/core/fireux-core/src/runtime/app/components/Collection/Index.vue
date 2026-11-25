<template>
  <section class="app-collection" aria-label="App directory">
    <div class="collection-manager__controls">
      <UInput
        v-model="query"
        :placeholder="hasMore ? 'Filter loaded apps…' : 'Search apps…'"
        :aria-label="hasMore ? 'Filter loaded apps' : 'Search apps'"
        icon="i-lucide-search"
        class="entity-collection__search"
      />
      <span class="entity-collection__count" role="status">{{
        countLabel
      }}</span>
    </div>
    <AppCollectionList v-if="visibleItems.length" :apps="visibleItems" />
    <UPageCard
      v-else
      :title="hasMore ? 'No matches in loaded apps' : 'No matching apps'"
      :description="
        hasMore
          ? 'Load more apps below or try another keyword.'
          : 'Try another name or keyword.'
      "
      variant="subtle"
      role="status"
    >
      <UButton
        v-if="query"
        label="Clear search"
        variant="soft"
        color="neutral"
        @click="query = ''"
      />
    </UPageCard>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { App } from '../../models/model'

const props = defineProps<{ apps: App[]; hasMore?: boolean }>()
const query = ref('')
const visibleItems = computed(() => {
  const term = query.value.trim().toLowerCase()
  if (!term) return props.apps

  return props.apps.filter(app =>
    [app.name, app.short_name, app.tagline, app.description, app.ecosystem_id]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(term)
  )
})
const countLabel = computed(
  () =>
    (query.value
      ? `${visibleItems.value.length} of ${props.apps.length} apps`
      : `${props.apps.length} app${props.apps.length === 1 ? '' : 's'}`) +
    (props.hasMore ? ' loaded' : '')
)
</script>

<style scoped>
.app-collection {
  display: grid;
  gap: calc(var(--spacing) * 5);
  min-width: 0;
}
</style>
