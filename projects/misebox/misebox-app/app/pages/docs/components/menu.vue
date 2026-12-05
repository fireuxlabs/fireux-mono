<!-- projects/misebox/misebox-app/app/pages/docs/components/menu.vue -->
<template>
  <UPage>
    <UPageHeader
      title="KitchenItem and Menu prices"
      description="One KitchenItem, two Menu placements. Illustrative data."
    >
      <template #links>
        <UButton to="/docs/components/item" label="Item study" color="neutral" variant="outline" />
      </template>
    </UPageHeader>

    <UPageBody>
      <UPageGrid>
        <UPageCard as="section" aria-label="Canonical KitchenItem" title="KitchenItem" description="Canonical Record">
          <ItemPill :item="tortillaStudy.item" />
          <p>Food · No selling price</p>
        </UPageCard>

        <MenuItemStudyCollection
          v-for="menu in menuPriceStudy"
          :key="menu.id"
          :menu="menu"
          :currency="menuStudyCurrency"
          @select="openItem(menu.name, $event)"
        />
      </UPageGrid>

      <UModal v-model:open="open" :title="selected?.menuName" description="Item details and allergen information.">
        <template #body>
          <ItemDetail v-if="selectedItem" :item="selectedItem" :currency="menuStudyCurrency">
            <UAlert color="warning" variant="subtle" title="Allergens" :description="tortillaStudy.allergens" />
            <p>{{ tortillaStudy.ingredients }}</p>
          </ItemDetail>
          <UEmpty v-else title="Item details unavailable" />
        </template>
      </UModal>

      <UAccordion :items="[{ label: 'MenuItem packets', slot: 'packets' }]">
        <template #packets>
          <pre><code>{{ packetExamples }}</code></pre>
        </template>
      </UAccordion>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import type { MenuItem } from 'fireux-kitchens/models/menu'
import { menuPriceStudy, menuStudyCurrency, tortillaStudy } from '../../../dev/itemStudy'
import MenuItemStudyCollection from '../../../dev/MenuItemStudyCollection.vue'

definePageMeta({ layout: 'docs' })
useHead({ title: 'KitchenItem and Menu prices · Misebox Components' })

const open = ref(false)
const selected = shallowRef<{ menuName: string; placement: MenuItem }>()
const selectedItem = computed(() => {
  const placement = selected.value?.placement
  if (placement?.item_id !== tortillaStudy.item.id) return

  return { ...tortillaStudy.item, price: placement.price }
})
const packetExamples = JSON.stringify(Object.fromEntries(menuPriceStudy.map(menu => [menu.name, menu.items])), null, 2)

function openItem(menuName: string, placement: MenuItem) {
  selected.value = { menuName, placement }
  open.value = true
}
</script>
