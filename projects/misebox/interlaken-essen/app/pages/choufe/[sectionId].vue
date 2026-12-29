<!-- projects/misebox/interlaken-essen/app/pages/choufe/[sectionId].vue -->
<template>
  <section
    class="market-page market-landing market-browse"
    :aria-labelledby="titleId"
  >
    <div class="market-landing__content">
      <p class="market-eyebrow">
        <NuxtLink to="/choufe">{{ copy('buy') }}</NuxtLink>
      </p>
      <h1 :id="titleId">{{ copy(section.labelKey) }}</h1>
      <p class="market-intro">{{ copy(section.descriptionKey) }}</p>
      <p role="status">{{ copy('marketplace_title') }} · {{ copy('market_offer_unavailable') }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useInterlakenCopy } from '@/composables/useInterlakenCopy'
import { findMarketSection } from '../../content/market-sections'

definePageMeta({ layout: 'marketplace', key: route => route.path })
const { copy } = useInterlakenCopy()
const route = useRoute<'choufe-sectionId'>()
const sectionId = String(route.params.sectionId || '')
const section = findMarketSection(sectionId)

if (!section) {
  throw createError({
    statusCode: 404,
    statusMessage: copy('category_not_found'),
  })
}

const titleId = `section-${section.id}`
useSeoMeta({
  title: () => `${copy(section.labelKey)} – Interlaken Essen`,
  description: () => copy(section.descriptionKey),
})
</script>
