<!-- projects/bringli/bringli-app/app/pages/pricing/[tier].vue -->
<template>
  <AppPricingTier
    :app-name="appName"
    :contact-email="contactEmail"
    :tier-id="tierId"
    :tiers="tiers"
  />
</template>
<script setup lang="ts">
import AppPricingTier from 'fireux-app/runtime/app/components/Pricing/Tier.vue'

const { appName, contactEmail, tiers } = useBringliPricing()
const route = useRoute<'pricing-tier'>()
const tierId = computed(() => String(route.params.tier || ''))
definePageMeta({
  layout: 'landing',
  validate: (route) =>
    route.name === 'pricing-tier' &&
    ['free', 'pro', 'business', 'managed', 'your-app'].includes(
      String(route.params.tier)
    ),
})
useSeoMeta({ title: () => `${tierId.value} pricing · Bringli` })
</script>
