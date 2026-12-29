<!-- packages/extensions/fireux-app/src/runtime/app/components/Pricing/Page.vue -->
<template>
  <div>
    <UPageHero :title="props.title" :description="props.description" />

    <UContainer v-if="planGroups.length">
      <section
        v-for="group in planGroups"
        :key="group.id || group.title || 'plans'"
      >
        <div v-if="group.title || group.description" class="pagebody">
          <h2 v-if="group.title">
            {{ group.title }}
          </h2>
          <p v-if="group.description">
            {{ group.description }}
          </p>
        </div>

        <UPricingPlans :plans="[...group.plans]" />
      </section>
    </UContainer>

    <UPageSection v-if="$slots.intro || $slots.default || $slots.actions">
      <div>
        <slot name="intro" />
        <slot />
        <div v-if="$slots.actions">
          <slot name="actions" />
        </div>
      </div>
    </UPageSection>
  </div>
</template>

<script setup lang="ts">
import { useHead, useRequestURL, useRuntimeConfig } from '#imports'
import { computed } from 'vue'
import {
  buildPricingOfferCatalog,
  normalizePricingPlanGroups,
  type PricingPlan,
  type PricingPlanGroup,
} from '../../utils/pricing/page'

const props = withDefaults(
  defineProps<{
    title?: string
    description?: string
    plans?: ReadonlyArray<PricingPlan>
    planGroups?: ReadonlyArray<PricingPlanGroup>
  }>(),
  {
    title: 'Pricing',
    description: '',
    plans: () => [],
    planGroups: () => [],
  }
)

const { fireux } = useRuntimeConfig().public
const requestUrl = useRequestURL()

const planGroups = computed(() =>
  normalizePricingPlanGroups(props.planGroups, props.plans)
)
const canonicalUrl = computed(() => {
  const origin = (fireux?.siteUrl || requestUrl.origin).replace(/\/$/, '')
  return `${origin}${requestUrl.pathname}`
})
const jsonLdScript = computed(() =>
  JSON.stringify(
    buildPricingOfferCatalog({
      name: fireux?.appName ? `${fireux.appName} Pricing` : props.title,
      description: props.description,
      groups: planGroups.value,
    })
  )
)

useHead(() => ({
  link: [{ rel: 'canonical', href: canonicalUrl.value }],
  script: planGroups.value.length
    ? [
        {
          key: 'pricing-json-ld',
          type: 'application/ld+json',
          innerHTML: jsonLdScript.value,
        },
      ]
    : [],
}))
</script>
