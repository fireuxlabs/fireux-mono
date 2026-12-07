<template>
  <UPage>
    <UPageHeader
      title="Components"
      description="Inspect FireUX components with example data before composing them into Apps."
    />
    <UPageBody>
      <UPageCard
        title="Item"
        description="Explore Item Pill, Card and Detail presentations."
        to="/docs/components/item"
      />
      <UPageCard title="System layouts" to="/docs/components/layouts" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

useHead({ title: 'Components · FireUX' })
</script>
