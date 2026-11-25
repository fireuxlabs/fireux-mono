<template>
  <UCard>
    <template #header><h2>Other Apps in this Ecosystem</h2></template>

    <UAlert v-if="status === 'pending'" title="Loading Apps" />
    <UAlert v-else-if="error" color="error" title="Could not read Apps" />
    <UPageGrid v-else-if="apps.length" as="ul">
      <li v-for="app in apps" :key="app.id">
        <UPageCard :as="{ title: 'h3' }" :title="app.name">
          <template #description>
            <p v-if="app.tagline">{{ app.tagline }}</p>
            <p>{{ app.id }}</p>
          </template>
          <template v-if="app.role" #footer>
            <UBadge color="neutral">{{ app.role }}</UBadge>
          </template>
        </UPageCard>
      </li>
    </UPageGrid>
    <UAlert v-else-if="page && !page.nextCursor" title="No other Apps in this Ecosystem" />
    <UAlert v-if="pageError" color="error" title="Could not load more Apps" />
    <UButton
      v-if="!error && page?.nextCursor"
      :loading="loadingMore"
      @click="loadMore"
    >
      {{ pageError ? 'Retry' : 'Load more' }}
    </UButton>
  </UCard>
</template>

<script setup lang="ts">
import type { App } from 'fireux-core/app'
import type { CollectionPage } from 'fireux-core/runtime/types/directory'

const { appId } = useRuntimeConfig().public.fireux
const { data, status, error } = await useFetch<CollectionPage<App>>('/api/apps', { retry: 0 })
const appended = shallowRef<CollectionPage<App>>()
const page = computed(() => appended.value ?? data.value)
const apps = computed(() => page.value?.items.filter(app => app.id !== appId) ?? [])

const loadingMore = ref(false)
const pageError = ref(false)

async function loadMore() {
  const current = page.value
  if (!current?.nextCursor || loadingMore.value) return

  loadingMore.value = true
  pageError.value = false
  try {
    const next = await $fetch<CollectionPage<App>>('/api/apps', {
      query: { cursor: current.nextCursor },
      retry: 0,
    })
    appended.value = { ...next, items: [...current.items, ...next.items] }
  } catch {
    pageError.value = true
  } finally {
    loadingMore.value = false
  }
}
</script>
