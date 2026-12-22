<!-- packages/ecosystem/fireux-misebox/app/Item/components/Detail.vue -->
<template>
  <UPageCard :title="item.name" :description="item.description">
    <template v-if="item.image" #header>
      <FirePhoto :src="item.image" />
    </template>
    <UBadge v-if="item.category" :label="item.category" color="neutral" variant="subtle" />
    <p v-if="item.culinarySource">{{ item.culinarySource }}</p>

    <section>
      <h3>Ingredients</h3>
      <p v-if="item.ingredients?.length">{{ item.ingredients.join(', ') }}</p>
      <p v-else>Ingredient information unavailable.</p>
    </section>

    <section>
      <h3>Allergens</h3>
      <ul v-if="item.allergens?.length">
        <li v-for="allergen in item.allergens" :key="allergen.name">
          {{ allergen.name }}
          <UBadge :label="allergenLabels[allergen.status]" color="neutral" variant="subtle" />
        </li>
      </ul>
      <p v-else>Allergen information unavailable.</p>
    </section>

    <section>
      <h3>Nutrition</h3>
      <template v-if="item.nutrition?.basis.trim()">
        <p>{{ item.nutrition.basis }}</p>
        <dl>
          <dt>Energy</dt>
          <dd>{{ item.nutrition.energyKcal }} kcal</dd>
          <dt>Protein</dt>
          <dd>{{ item.nutrition.proteinGrams }} g</dd>
        </dl>
      </template>
      <p v-else>Nutrition information unavailable.</p>
    </section>

    <slot />
  </UPageCard>
</template>

<script setup lang="ts">
import { FirePhoto, UBadge, UPageCard } from '#components'
import type { MiseboxItem } from '../../../shared/Item/item'

defineProps<{ item: MiseboxItem }>()

const allergenLabels = {
  contains: 'Contains',
  'confirmed-absent': 'Confirmed absent',
  unknown: 'Unknown',
}
</script>
