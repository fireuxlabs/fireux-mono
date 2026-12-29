<!-- projects/misebox/interlaken-essen/app/pages/marktplatz/index.vue -->
<template>
  <section
    class="market-page market-directory"
    aria-labelledby="marketplace-title"
  >
    <div class="market-directory__content">
      <header class="market-directory__heading">
        <p class="market-eyebrow">{{ copy('marketplace_eyebrow') }}</p>
        <h1 id="marketplace-title">{{ copy('marketplace_title') }}</h1>
        <p class="market-intro">{{ copy('marketplace_intro') }}</p>
      </header>

      <p role="status">{{ copy('market_offer_unavailable') }}</p>
      <NuxtLink to="/choufe">{{ copy('buy_categories_label') }}</NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useInterlakenCopy } from '@/composables/useInterlakenCopy'

definePageMeta({ layout: 'marketplace' })
const { copy } = useInterlakenCopy()
useSeoMeta({
  title: () => copy('marketplace_seo_title'),
  description: () => copy('marketplace_intro'),
})
</script>
