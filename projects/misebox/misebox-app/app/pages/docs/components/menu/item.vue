<!-- projects/misebox/misebox-app/app/pages/docs/components/menu/item.vue -->
<template>
  <UPage>
    <UPageHeader
      title="MenuItem"
      description="Both Menus reference the same Kitchen Item. Each MenuItem sets its own selling price."
    >
      <template #links>
        <UButton to="/docs/components/menu" label="Menu" color="neutral" variant="outline" />
        <UButton to="/docs/components/kitchen/item" label="Referenced KitchenItem" color="neutral" variant="outline" />
      </template>
    </UPageHeader>

    <UPageBody>
      <UPageGrid>
        <UPageCard v-for="menu in menuPriceStudy" :key="menu.id" as="section" :aria-label="menu.name" :title="menu.name">
          <template v-for="placement in menu.items" :key="placement.id">
            <div v-if="placement.item_id === item.id">
              <h3>{{ item.name }}</h3>
              <p>{{ formatPrice(placement.price, menuStudyCurrency) }}</p>
              <UModal :title="menu.name" description="Item details and allergen information.">
                <UButton
                  label="View details"
                  :aria-label="'View details for ' + item.name + ' on the ' + menu.name"
                  color="neutral"
                  variant="outline"
                  trailing-icon="i-lucide-arrow-up-right"
                />
                <template #body>
                  <FirePhoto :src="item.image" />
                  <h3>{{ item.name }}</h3>
                  <p>{{ item.description }}</p>
                  <p>{{ formatPrice(placement.price, menuStudyCurrency) }}</p>
                  <UAlert color="warning" variant="subtle" title="Allergens" :description="tortillaStudy.allergens" />
                  <p>{{ tortillaStudy.ingredients }}</p>
                </template>
              </UModal>
            </div>
          </template>
        </UPageCard>
      </UPageGrid>

      <UAccordion :items="[{ label: 'MenuItem packets', slot: 'packets' }]">
        <template #packets>
          <pre><code>{{ packetExamples }}</code></pre>
        </template>
      </UAccordion>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

import { formatPrice } from 'fireux-core/format-price'
import { menuPriceStudy, menuStudyCurrency, tortillaStudy } from '../../../../dev/itemStudy'

useHead({ title: 'MenuItem · Misebox Components' })

const { item } = tortillaStudy
const packetExamples = JSON.stringify(Object.fromEntries(menuPriceStudy.map(menu => [menu.name, menu.items])), null, 2)
</script>
