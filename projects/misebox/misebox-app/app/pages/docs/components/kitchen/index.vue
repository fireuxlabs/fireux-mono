<!-- projects/misebox/misebox-app/app/pages/docs/components/kitchen/index.vue -->
<template>
  <UPage>
    <UPageHeader
      title="Kitchen Cell and Pill"
      description="Select a card to see its Kitchen as a Pill. Garden Café uses the Misebox icon as an illustrative logo."
    >
      <template #links>
        <UButton to="/docs/components/kitchen/item" label="Item Cell and Pill" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <DocsSection title="KitchenCell">
        <p>Pass a <code>KitchenRead</code> as <code>kitchen</code>. Set <code>to</code> to override the detail link or <code>:to="false"</code> to remove it.</p>
        <DocsExample :code="cellCode">
          <UPageGrid class="example-grid">
            <KitchenCell
              v-for="{ kitchen, logoSrc } in examples"
              :key="kitchen.id"
              :kitchen="kitchen"
              :logo-src="logoSrc"
              :to="`#${kitchen.id}`"
            />
          </UPageGrid>
        </DocsExample>
      </DocsSection>
      <DocsSection title="KitchenPill">
        <p>Both components use <code>logoSrc</code> for approved public artwork. Without a logo, they show initials.</p>
        <DocsExample :code="pillCode">
          <UPageGrid class="example-grid">
            <KitchenPill
              v-for="{ kitchen, logoSrc } in examples"
              :id="kitchen.id"
              :key="kitchen.id"
              :kitchen="kitchen"
              :logo-src="logoSrc"
            />
          </UPageGrid>
        </DocsExample>
      </DocsSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Kitchen Cell and Pill · Misebox Components' })

const cellCode = `<KitchenCell
  :kitchen="kitchen"
  :logo-src="logoSrc"
  :to="\`#\${kitchen.id}\`"
/>`
const pillCode = `<KitchenPill
  :id="kitchen.id"
  :kitchen="kitchen"
  :logo-src="logoSrc"
/>`

const examples = [
  {
    kitchen: { id: 'logo', name: 'Garden Café', description: 'Seasonal lunches in the courtyard.' },
    logoSrc: '/img/app/pwa/icon-192.png',
  },
  {
    kitchen: { id: 'initials', name: 'Lakeside Bakery', description: 'Sourdough loaves and morning pastries.' },
  },
  {
    kitchen: { id: 'long-name', name: 'The Old Mill Kitchen and Community Bakehouse by the Lake', description: '' },
  },
  {
    kitchen: { id: 'no-description', name: 'Alpine Table', description: '' },
  },
]
</script>
