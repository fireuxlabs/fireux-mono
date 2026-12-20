<template>
  <UPage>
    <UPageHeader title="Documentation" />
    <UPageBody>
      <UPageCard
        v-if="hasComponents"
        title="Components"
        description="Explore the components and examples documented by this App."
        to="/docs/components"
      />
      <UPageCard v-else title="System layouts" to="/docs/components/layouts" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

const hasComponents = useRouter().hasRoute('docs-components')
useHead({ title: 'Documentation' })
</script>
