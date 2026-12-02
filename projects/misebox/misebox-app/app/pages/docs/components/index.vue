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
      <UPageCard
        title="Menu"
        description="Browse a Menu and open the underlying Item details."
        to="/docs/components/menu"
      />
      <UPageCard title="System layouts" to="/docs/components/layouts" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'library' })
useHead({ title: 'Components · Misebox' })
</script>
