<!-- projects/misebox/interlaken-essen/app/pages/admin/marketplace/[storeId].vue -->
<template>
  <section
    class="market-page market-storefront"
    aria-labelledby="storefront-title"
  >
    <p v-if="state === 'loading'">{{ copy('market_loading') }}</p>
    <p v-else-if="message" class="is-error" role="alert">{{ message }}</p>
    <MarketplaceCanonicalStorefront
      v-else-if="store"
      :store="store"
      preview
      back-to="/admin/marketplace"
    />
  </section>
</template>

<script setup lang="ts">
import { useMarketplaceClient } from 'fireux-marketplace/runtime/marketplace-store/composables/useMarketplaceClient'
import MarketplaceCanonicalStorefront from '@/MarketplaceStore/components/CanonicalStorefront.vue'
import { useAsyncData } from 'nuxt/app'

import { computed } from 'vue'

import { useInterlakenCopy } from '@/composables/useInterlakenCopy'
import type { MarketplaceStoreDirectoryEntry } from 'fireux-marketplace/runtime/marketplace-store/models/marketplace-api.model'

definePageMeta({ layout: 'marketplace' })

const { copy } = useInterlakenCopy()
const route = useRoute()
const storeId = computed(() => {
  const id = route.params.storeId
  return typeof id === 'string' ? id.trim() : ''
})
const { user: liveUser } = useAuth()
const liveRecords = useAsyncData(
  computed(
    () => `market-preview:${liveUser.value?.uid || ''}:${storeId.value}`
  ),
  async (_nuxtApp, { signal }) => {
    const fetchRead = $fetch.create({ signal, cache: 'no-store' })
    return useMarketplaceClient(fetchRead).previewStore(storeId.value)
  },
  { server: false }
)
const store = computed<MarketplaceStoreDirectoryEntry | null>(
  () => liveRecords.data.value?.store || null
)
const state = computed(() =>
  liveRecords.pending.value
    ? 'loading'
    : liveRecords.error.value
      ? 'error'
      : 'idle'
)
const message = computed(() =>
  liveRecords.error.value ? copy('market_generic_error') : ''
)

useSeoMeta({
  title: () =>
    `${store.value?.name || copy('market_admin_preview')} – Interlaken Essen`,
})
</script>
