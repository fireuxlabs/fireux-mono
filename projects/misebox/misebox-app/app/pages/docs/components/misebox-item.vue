<!-- projects/misebox/misebox-app/app/pages/docs/components/misebox-item.vue -->
<template>
  <UPage>
    <UPageHeader title="Misebox Item" description="Compare how a Kitchen and a Supplier present two illustrative Margheritas." />

    <UPageBody>
      <UTabs :items="examples">
        <template #kitchen>
          <MiseboxItemStudyDetail :item="kitchenMargherita">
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
          </MiseboxItemStudyDetail>
        </template>

        <template #supplier>
          <MiseboxItemStudyDetail :item="supplierMargherita">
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
          </MiseboxItemStudyDetail>
        </template>
      </UTabs>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { kitchenMargherita, supplierMargherita } from '../../../dev/miseboxItemStudy'
import MiseboxItemStudyDetail from '../../../dev/MiseboxItemStudyDetail.vue'

definePageMeta({ layout: 'docs' })
useHead({ title: 'Misebox Item · Misebox Components' })

const examples = [
  { label: 'Kitchen-made', slot: 'kitchen' },
  { label: 'Supplier-packaged', slot: 'supplier' },
]
</script>
