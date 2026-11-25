<template>
  <UPageGrid as="ul" class="app-collection-list" aria-label="Apps">
    <li v-for="app in apps" :key="app.id">
      <FireCollectionCell :cell="cellFor(app)" />
    </li>
  </UPageGrid>
  <FireDiagnosticsDebugPanel
    title="Apps collection surface"
    context="Passed Apps rendered as collection cells."
    object-origin="passed"
    :objects="{ apps }"
    launcher
  />
</template>
<script setup lang="ts">
import type { CollectionCellData } from '../../../types/collection-cell'
import { resolveAppMediaForView } from '../../media/utils'
import type { App } from '../../models/model'

type CollectionApp = Pick<App, 'id' | 'name' | 'tagline' | 'description' | 'media'>
defineProps<{ apps: CollectionApp[] }>()

function cellFor(app: CollectionApp): CollectionCellData {
  const { logoUrl, thumbnailUrl } = resolveAppMediaForView(app.media, { owningAppBundle: false })
  return {
    title: app.name,
    description: app.tagline || app.description || '',
    image: logoUrl || thumbnailUrl,
    to: `/apps/${encodeURIComponent(app.id)}`,
  }
}
</script>

<style scoped>
.app-collection-list {
  list-style: none;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
}
</style>
