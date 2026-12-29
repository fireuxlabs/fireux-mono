<!-- projects/misebox/interlaken-essen/app/components/verchoufe/Main.vue -->
<template>
  <div class="market-sell-start">
    <p class="market-eyebrow">{{ copy('sell_eyebrow') }}</p>
    <h1 :id="id">{{ copy('sell') }}</h1>
    <p class="market-intro">{{ copy('sell_intro') }}</p>

    <ul class="market-sell-points">
      <li>
        <UIcon name="i-lucide-gift" aria-hidden="true" />
        <span>{{ copy('sell_free') }}</span>
      </li>
      <li>
        <UIcon name="i-lucide-handshake" aria-hidden="true" />
        <span>{{ copy('sell_direct') }}</span>
      </li>
      <li>
        <UIcon name="i-lucide-map-pin" aria-hidden="true" />
        <span>{{ copy('sell_local') }}</span>
      </li>
    </ul>

    <p role="status">{{ copy('register_business') }} · {{ copy('market_offer_unavailable') }}</p>
  </div>
</template>

<script setup lang="ts">
import { useInterlakenCopy } from '@/composables/useInterlakenCopy'

defineProps<{
  id?: string
}>()

const { copy } = useInterlakenCopy()
</script>
