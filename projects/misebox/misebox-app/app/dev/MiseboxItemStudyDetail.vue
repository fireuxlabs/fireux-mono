<!-- projects/misebox/misebox-app/app/dev/MiseboxItemStudyDetail.vue -->
<template>
  <ItemDetail :item="item">
    <p>{{ item.culinarySource }}</p>

    <DocsSection title="Ingredients">
      <p>{{ item.ingredients.join(', ') }}</p>
    </DocsSection>

    <DocsSection title="Allergens">
      <ul v-if="item.allergens.length">
        <li v-for="allergen in item.allergens" :key="allergen.name">
          {{ allergen.name }}
          <UBadge :label="allergenLabels[allergen.status]" color="neutral" variant="subtle" />
        </li>
      </ul>
      <p v-else>Allergen information unavailable.</p>
    </DocsSection>

    <DocsSection title="Nutrition">
      <p>{{ item.nutrition.basis }}</p>
      <dl>
        <dt>Energy</dt>
        <dd>{{ item.nutrition.energyKcal }} kcal</dd>
        <dt>Protein</dt>
        <dd>{{ item.nutrition.proteinGrams }} g</dd>
      </dl>
    </DocsSection>

    <slot />
  </ItemDetail>
</template>

<script setup lang="ts">
import type { MiseboxItemStudy } from './miseboxItemStudy'

defineProps<{ item: MiseboxItemStudy }>()

const allergenLabels = {
  contains: 'Contains',
  'confirmed-absent': 'Confirmed absent',
  unknown: 'Unknown',
}
</script>
