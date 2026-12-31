<!-- projects/misebox/misebox-app/app/pages/docs/components/kitchen/index.vue -->
<template>
  <UPage>
    <UPageHeader
      title="Kitchen Cell and Pill"
      description="Select a cell to see its standalone pill. Garden Café uses the Misebox icon as a sample logo."
    >
      <template #links>
        <UButton to="/docs/components/kitchen/item" label="KitchenItem" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <DocsSection title="Kitchen Cell">
        <KitchenCell
          v-for="{ kitchen, publicLogoSrc } in examples"
          :key="kitchen.id"
          :kitchen="kitchen"
          :public-logo-src="publicLogoSrc"
          :to="`#${kitchen.id}`"
        />
      </DocsSection>
      <DocsSection title="Kitchen Pill">
        <KitchenPill
          v-for="{ kitchen, publicLogoSrc } in examples"
          :id="kitchen.id"
          :key="kitchen.id"
          :kitchen="kitchen"
          :public-logo-src="publicLogoSrc"
        />
      </DocsSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

useHead({ title: 'Kitchen · Misebox Components' })

const examples = [
  {
    kitchen: { id: 'logo', name: 'Garden Café', description: 'Seasonal lunches in the courtyard.' },
    publicLogoSrc: '/img/app/pwa/icon-192.png',
  },
  {
    kitchen: { id: 'initials', name: 'Lakeside Bakery', description: 'Sourdough loaves and morning pastries.' },
  },
  {
    kitchen: { id: 'long-name', name: 'The Old Mill Kitchen and Community Bakehouse by the Lake', description: '' },
  },
]
</script>
