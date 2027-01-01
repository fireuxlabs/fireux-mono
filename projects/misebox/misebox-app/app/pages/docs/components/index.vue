<!-- projects/misebox/misebox-app/app/pages/docs/components/index.vue -->
<template>
  <UPage>
    <UPageHeader
      title="Components"
      description="Inspect FireUX components with example data before composing them into Apps."
    />
    <UPageBody>
      <UPageCard
        title="Kitchen presentation"
        description="Explore Identity and Items in a miniature Misebox Workspace."
        to="/docs/components/presentation"
      />
      <UPageCard
        title="Misebox Item"
        description="Compare Kitchen and Supplier uses of the same hospitality presentation."
        to="/docs/components/misebox-item"
      />
      <UPageCard
        title="Kitchen Cell and Pill"
        description="Compare a logo, initials and a long Kitchen name without a description."
        to="/docs/components/kitchen"
      />
      <UPageCard
        title="Item Cell and Pill"
        description="Compare photos, initials, long descriptions and availability in the Kitchen catalogue."
        to="/docs/components/kitchen/item"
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
