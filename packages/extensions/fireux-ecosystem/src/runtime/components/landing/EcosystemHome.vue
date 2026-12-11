<template>
  <div>
    <FireLandingOperationRail
      v-if="railItems.length"
      :ariaLabel="railLabel"
      :operations="railItems"
    />

    <FireLandingProductIndex
      :content="content"
      hero-layout="proof-wide"
      presentation="immersive"
      :region-order="regionOrder"
      :section-dwell="sectionDwell"
    >
      <template #hero-preview>
        <slot name="hero-preview">
          <FireLandingProductHeroImage
            :src="heroImage"
            :alt="heroAlt"
            :position="heroPosition"
          />
        </slot>
      </template>

      <template #onboarding>
        <FireLandingProductPricingStrip
          :app-name="appName"
          :plans="props.pricingPlans"
        />
      </template>

      <template v-if="surfaceItems.length" #surfaces>
        <slot name="surfaces">
          <FireLandingProductSurfaceShowcase :items="surfaceItems" />
        </slot>
      </template>

    </FireLandingProductIndex>

    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useFireUXConfig } from 'fireux-core/runtime/app/composables/config/FireUXConfig'
import type {
  LandingPricingPlan,
  LandingOperationRailItem,
  LandingProductIndexContent,
  LandingProductSurface,
} from 'fireux-app/runtime/models/landing/product'

const props = withDefaults(
  defineProps<{
    content: LandingProductIndexContent
    heroAlt: string
    heroImage: string
    heroPosition?: string
    pricingPlans: readonly LandingPricingPlan[]
    railItems?: readonly LandingOperationRailItem[]
    railLabel?: string
    sectionDwell?: boolean
    surfaceItems?: readonly LandingProductSurface[]
  }>(),
  {
    heroPosition: 'center',
    railItems: () => [],
    railLabel: 'Product work',
    sectionDwell: true,
    surfaceItems: () => [],
  }
)

const { appName } = useFireUXConfig()
const regionOrder = computed(() => props.surfaceItems.length ? ['surfaces'] as const : [])

</script>
