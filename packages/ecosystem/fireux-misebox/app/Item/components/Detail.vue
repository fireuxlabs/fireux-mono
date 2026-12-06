<!-- packages/ecosystem/fireux-misebox/app/Item/components/Detail.vue -->
<template>
  <ItemDetail :item="coreItem">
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
  </ItemDetail>
</template>

<script setup lang="ts">
import { ItemDetail, UBadge } from '#components'
import { computed } from 'vue'
import type { MiseboxItem } from '../../../shared/Item/item'

const props = defineProps<{ item: MiseboxItem }>()

const coreItem = computed(() => ({
  id: props.item.id ?? '',
  name: props.item.name,
  image: props.item.image ?? '',
  description: props.item.description,
  item_kind: props.item.item_kind,
}))

const allergenLabels = {
  contains: 'Contains',
  'confirmed-absent': 'Confirmed absent',
  unknown: 'Unknown',
}
</script>
