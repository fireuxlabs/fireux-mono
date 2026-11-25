<template>
  <UCard>
    <template #header><h2>Other Apps in this Ecosystem</h2></template>

    <UAlert v-if="read.status === 'loading'" title="Loading Apps" />
    <UAlert v-else-if="read.status === 'setup'" title="Configure the local Firestore emulator" />
    <UAlert v-else-if="read.status === 'ready' && !read.apps.length && !read.cursor" title="No other Apps in this Ecosystem" />
    <UAlert v-else-if="read.status === 'error'" color="error" title="Could not read Apps" />
    <UPageGrid v-else-if="read.status === 'ready' && read.apps.length" as="ul">
      <li v-for="app in read.apps" :key="app.id">
        <UPageCard :as="{ title: 'h3' }" :title="app.name">
          <template #description>
            <p v-if="app.tagline">{{ app.tagline }}</p>
            <p>{{ app.id }}</p>
          </template>
          <template v-if="app.role || app.status" #footer>
            <UBadge v-if="app.role" color="neutral">{{ app.role }}</UBadge>
            <UBadge v-if="app.status" :color="app.status === 'active' ? 'success' : 'neutral'">
              {{ app.status }}
            </UBadge>
          </template>
        </UPageCard>
      </li>
    </UPageGrid>
    <UAlert v-if="pageError" color="error" title="Could not load more Apps" />
    <UButton
      v-if="read.status === 'ready' && read.cursor"
      :loading="loadingMore"
      @click="loadPage(read.cursor)"
    >
      {{ pageError ? 'Retry' : 'Load more' }}
    </UButton>
  </UCard>
</template>

<script setup lang="ts">
import { collection, documentId, getDocs, limit, orderBy, query, startAfter, where } from 'firebase/firestore'
import { readAppSummary, type AppSummary } from '../app-display'

const { appId, ecosystemId } = useAppConfig().fireux
const { $firestore } = useNuxtApp()
const pageSize = 12

const read = ref<
  | { status: 'loading' | 'setup' | 'error' }
  | { status: 'ready'; apps: AppSummary[]; cursor: string | null }
>({ status: 'loading' })
const loadingMore = ref(false)
const pageError = ref(false)

async function loadPage(cursor?: string) {
  if (!$firestore) {
    read.value = { status: 'setup' }
    return
  }
  if (loadingMore.value) return

  loadingMore.value = Boolean(cursor)
  pageError.value = false
  try {
    const snapshot = await getDocs(query(
      collection($firestore, 'apps'),
      where('ecosystem_id', '==', ecosystemId),
      where('status', '==', 'active'),
      orderBy(documentId()),
      ...(cursor ? [startAfter(cursor)] : []),
      limit(pageSize + 1),
    ))
    if (snapshot.metadata.fromCache) throw new Error('App page is unavailable')

    const documents = snapshot.docs.slice(0, pageSize)
    const apps = read.value.status === 'ready' ? [...read.value.apps] : []
    for (const document of documents) {
      if (document.id === appId) continue
      const app = readAppSummary(document.id, document.data())
      if (!app) throw new Error('App has no usable name')
      apps.push(app)
    }

    read.value = {
      status: 'ready',
      apps,
      cursor: snapshot.size > pageSize ? documents.at(-1)!.id : null,
    }
  } catch {
    if (cursor) pageError.value = true
    else read.value = { status: 'error' }
  } finally {
    loadingMore.value = false
  }
}

onMounted(() => loadPage())
</script>
