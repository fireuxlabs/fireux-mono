<!-- projects/slap/slap-app/app/components/Landing/Index.vue -->
<template>
  <div>
    <UPageHero
      orientation="horizontal"
      :title="[hero.title, ...hero.accent].join(' ')"
      :description="hero.description"
      :links="[hero.primaryAction, { ...hero.secondaryAction, color: 'neutral', variant: 'outline' }]"
    >
      <img
        src="/img/landing/brand-commerce-hero-v1.png"
        alt="A small brand team preparing products and storefront content"
      >
    </UPageHero>
    <UPageSection title="Commerce with culture">
      <UPageGrid>
        <UPageCard
          v-for="surface in surfaceItems"
          :key="surface.id"
          :title="surface.title"
          :description="surface.description"
          :icon="surface.icon"
          :to="surface.to"
        />
      </UPageGrid>
    </UPageSection>
    <UPageSection title="Plans">
      <UPricingPlans :plans="plans" />
    </UPageSection>
  </div>
</template>

<script setup lang="ts">
import { content, surfaceItems } from '../../content/landing'

const { hero } = content
const { landingTiers } = useSlapPricing()
const plans = computed(() => landingTiers.value.map(tier => ({
  ...tier,
  features: [...tier.features],
  button: { label: `View ${tier.title}`, to: tier.to },
})))
</script>
