<!-- packages/core/fireux-core/entities/App/components/Collection.vue -->
<template>
  <section class="app-collection" aria-label="Other apps in this ecosystem">
    <h2>Other apps in this ecosystem</h2>
    <UEmpty v-if="status === 'pending'" role="status" loading title="Loading apps…" size="sm" variant="naked" />
    <UEmpty v-else-if="error" title="Could not load other apps" size="sm" variant="naked">
      <template #actions>
        <UButton label="Try again" color="neutral" variant="outline" @click="refresh()" />
      </template>
    </UEmpty>
    <UPageGrid v-else-if="apps.length" as="ul">
      <UPageCard v-for="app in apps" :key="app.id" as="li" :description="app.tagline || app.description">
        <template v-if="app.media?.logo_url || app.media?.thumbnail_url" #leading>
          <UAvatar :src="app.media.logo_url || app.media.thumbnail_url" alt="" />
        </template>
        <template #title><h3>{{ app.name }}</h3></template>
      </UPageCard>
    </UPageGrid>
    <UEmpty
      v-else-if="page && !page.nextCursor"
      title="No other apps in this ecosystem yet"
      size="sm"
      variant="naked"
    />
    <UAlert v-if="pageError" role="alert" color="error" variant="subtle" title="Could not load more apps" />
    <div v-if="!error && page?.nextCursor">
      <UButton color="neutral" variant="outline" :loading="loadingMore" @click="loadMore">
        {{ pageError ? 'Try again' : 'Load more apps' }}
      </UButton>
    </div>
  </section>
</template>

<script setup lang="ts">
const appId = useRuntimeConfig().public.fireux?.appId
const { read, loadMore, loadingMore, pageError } = useApp({ collection: true })
const { data: page, status, error, refresh } = await read
const apps = computed(() => page.value?.items.filter(app => app.id !== appId) ?? [])
</script>

<style scoped>
.app-collection {
  display: grid;
  gap: calc(var(--spacing) * 4);
  padding-block: calc(var(--spacing) * 5);
}

.app-collection h2 {
  color: var(--ui-text-highlighted);
  font-size: var(--text-xl);
  font-weight: var(--font-weight-semibold);
}
</style>
