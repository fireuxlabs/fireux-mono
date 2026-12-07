<!-- projects/misebox/misebox-app/app/pages/docs/components/misebox-item.vue -->
<template>
  <UPage>
    <UPageHeader title="Misebox Item" description="Compare Kitchen-made, Supplier-packaged and name-only Margherita examples." />

    <UPageBody>
      <UTabs :items="examples">
        <template #kitchen>
          <MiseboxItemDetail :item="kitchenMargherita">
            <DocsSection title="Production">
              <dl>
                <dt>Recipe</dt>
                <dd>House Margherita</dd>
                <dt>Batch yield</dt>
                <dd>8 pizzas</dd>
                <dt>Preparation</dt>
                <dd>Ferment the dough overnight, then bake to order.</dd>
                <dt>Estimated production cost</dt>
                <dd>CHF 3.40 per pizza</dd>
              </dl>
            </DocsSection>
          </MiseboxItemDetail>
        </template>

        <template #supplier>
          <MiseboxItemDetail :item="supplierMargherita">
            <DocsSection title="Procurement">
              <dl>
                <dt>Supplier SKU</dt>
                <dd>MARG-330</dd>
                <dt>Packaging</dt>
                <dd>6 × 330 g frozen pizzas per case</dd>
                <dt>Availability</dt>
                <dd>In stock</dd>
                <dt>Purchasing terms</dt>
                <dd>CHF 24 per case, minimum order one case</dd>
              </dl>
            </DocsSection>
          </MiseboxItemDetail>
        </template>

        <template #name-only>
          <MiseboxItemDetail :item="nameOnlyMargherita" />
        </template>
      </UTabs>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

import MiseboxItemDetail from 'fireux-misebox/item/Detail.vue'
import { kitchenMargherita, nameOnlyMargherita, supplierMargherita } from '../../../dev/miseboxItemStudy'

useHead({ title: 'Misebox Item · Misebox Components' })

const examples = [
  { label: 'Kitchen-made', slot: 'kitchen' },
  { label: 'Supplier-packaged', slot: 'supplier' },
  { label: 'Name only', slot: 'name-only' },
]
</script>
