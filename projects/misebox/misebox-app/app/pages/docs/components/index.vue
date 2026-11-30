<template>
  <UPage>
    <UPageHeader
      title="Components"
      description="Inspect FireUX components with example data before composing them into Apps."
    />
    <UPageBody>
      <UPageCard
        title="Item"
        description="See how Misebox specializes the shared Item and presents it in a Kitchen."
        to="/docs/components/item"
      />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'library' })
useHead({ title: 'Components · Misebox' })
</script>
