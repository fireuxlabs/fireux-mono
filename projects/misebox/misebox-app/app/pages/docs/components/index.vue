<!-- projects/misebox/misebox-app/app/pages/docs/components/index.vue -->
<template>
  <UPage>
    <UPageHeader
      title="Components"
      description="Inspect FireUX components with example data before composing them into Apps."
    />
    <UPageBody>
      <UPageCard
        title="Item"
        description="Shared FireUX Item contract, Pill, Card and Detail."
        to="/docs/components/item"
      />
      <UPageCard
        title="Misebox Item"
        description="Compare Kitchen and Supplier uses of the same hospitality presentation."
        to="/docs/components/misebox-item"
      />
      <UPageCard
        title="Kitchen"
        description="Kitchen identity and its owned KitchenItem records."
        to="/docs/components/kitchen"
      />
      <UPageCard
        title="Menu"
        description="Menu organization and MenuItem selling prices."
        to="/docs/components/menu"
      />
      <UPageCard title="System layouts" to="/docs/components/layouts" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

useHead({ title: 'Components · Misebox' })
</script>
