<!-- projects/misebox/misebox-app/app/pages/docs/components/kitchen/item.vue -->
<template>
  <UPage>
    <UPageHeader
      title="Item Cell and Pill"
      description="Select a catalogue card to see the same Item as a Pill. These examples use local artwork and sample records."
    >
      <template #links>
        <UButton to="/docs/components/kitchen" label="Kitchen" color="neutral" variant="outline" />
        <UButton to="/docs/components/menu/item" label="Menu pricing" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <DocsSection title="KitchenItemCell">
        <p>Pass <code>kitchenId</code> and an <code>ItemRead</code> as <code>item</code>. Set <code>to</code> to override the detail link. Workspace passes <code>null</code> and handles <code>select</code> to preview the Item in place.</p>
        <DocsExample :code="cellCode">
          <UPageGrid class="example-grid">
            <KitchenItemCell
              v-for="item in itemExamples"
              :key="item.id"
              kitchen-id="study"
              :item="item"
              :to="`#${item.id}`"
            />
          </UPageGrid>
        </DocsExample>
      </DocsSection>
      <DocsSection title="KitchenItemPill">
        <p>The Pill uses <code>item.image</code> or initials. Use <code>factsOnly</code> beside an existing name and photo.</p>
        <DocsExample :code="pillCode">
          <UPageGrid class="example-grid">
            <KitchenItemPill v-for="item in itemExamples" :id="item.id" :key="item.id" :item="item" />
          </UPageGrid>
        </DocsExample>
        <DocsExample title="Category and availability" code='<KitchenItemPill :item="item" facts-only />'>
          <UPageGrid class="example-grid">
            <KitchenItemPill v-for="item in itemExamples" :key="item.id" :item="item" facts-only />
          </UPageGrid>
        </DocsExample>
      </DocsSection>
      <DocsSection title="Example record">
        <p>The Kitchen owns the Item. Each Menu sets its own selling price.</p>
        <DocsCode :code="JSON.stringify(tortillaStudy.item, null, 2)" />
      </DocsSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { itemExamples, tortillaStudy } from '../../../../dev/itemStudy'

definePageMeta({ layout: 'docs' })
useHead({ title: 'Item Cell and Pill · Misebox Components' })

const cellCode = `<KitchenItemCell
  :kitchen-id="kitchenId"
  :item="item"
  :to="\`#\${item.id}\`"
/>`
const pillCode = '<KitchenItemPill :id="item.id" :item="item" />'
</script>
