<template>
  <UPage>
    <UPageHeader title="Documentation" />
    <UPageBody>
      <UPageCard
        title="Components"
        description="Explore the components and examples documented by this App."
        to="/docs/components"
      />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'library' })
useHead({ title: 'Documentation' })
</script>
