<template>
  <UPage>
    <UPageHeader
      title="Components"
      description="Inspect FireUX components with example data before composing them into Apps."
    />
    <UPageBody>
      <UPageCard
        title="Item"
        description="Study the universal Item contract and its optional fields."
        to="/docs/components/item"
      />
      <UPageCard title="System layouts" to="/docs/components/layouts" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'library' })
useHead({ title: 'Components · FireUX' })
</script>
