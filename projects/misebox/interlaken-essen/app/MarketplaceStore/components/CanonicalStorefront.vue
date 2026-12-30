<!-- projects/misebox/interlaken-essen/app/MarketplaceStore/components/CanonicalStorefront.vue -->
<template>
  <article class="market-storefront__content">
    <NuxtLink :to="backTo" class="market-storefront__back">
      <UIcon name="i-lucide-arrow-left" aria-hidden="true" />
      {{
        copy(preview ? 'market_admin_back' : 'storefront_back_to_marketplace')
      }}
    </NuxtLink>

    <p v-if="preview" class="market-storefront__prototype-note">
      <UIcon name="i-lucide-eye" aria-hidden="true" />
      {{ copy('market_draft_preview_notice') }}
    </p>

    <section class="market-storefront__hero market-storefront__hero--canonical">
      <div class="market-storefront__intro">
        <p class="market-eyebrow">
          {{ copy(preview ? 'market_draft_preview' : 'market_live_store') }}
        </p>
        <h1 id="storefront-title">{{ store.name }}</h1>
        <div class="market-storefront__facts">
          <span>
            <UIcon name="i-lucide-map-pin" aria-hidden="true" />
            {{ store.locality.postal_code }} · {{ store.locality.label }}
          </span>
          <span v-for="method in store.fulfilment_methods" :key="method">
            <UIcon
              :name="
                method === 'collection'
                  ? 'i-lucide-shopping-basket'
                  : 'i-lucide-bike'
              "
              aria-hidden="true"
            />
            {{ methodLabel(method) }}
          </span>
        </div>
        <p class="market-storefront__description">{{ store.description }}</p>
      </div>

      <div class="market-canonical-store__art">
        <img
          v-if="store.image_url"
          :src="store.image_url"
          :alt="store.image_alt"
        />
        <span v-else aria-hidden="true">
          <UIcon name="i-lucide-mountain-snow" />
          <UIcon name="i-lucide-store" />
        </span>
      </div>
    </section>
  </article>
</template>

<script setup lang="ts">
import { useInterlakenCopy } from '@/composables/useInterlakenCopy'
import type { MarketplaceStoreDirectoryEntry } from 'fireux-marketplace/runtime/marketplace-store/models/marketplace-api.model'
import type { MarketplaceFulfilmentMethod } from 'fireux-marketplace/runtime/marketplace-store/models/marketplace.model'

withDefaults(
  defineProps<{
    store: MarketplaceStoreDirectoryEntry
    preview?: boolean
    backTo?: string
  }>(),
  {
    preview: false,
    backTo: '/marktplatz',
  }
)
const { copy } = useInterlakenCopy()
function methodLabel(method: MarketplaceFulfilmentMethod) {
  return copy(
    method === 'collection' ? 'market_collection' : 'market_local_delivery'
  )
}
</script>
