<template>
  <UPage>
    <UPageHeader :as="{ title: 'h2' }" title="Items" description="The things this Kitchen sells.">
      <template #links>
        <UButton :to="`/kitchens/${encodeURIComponent(id)}/menus`" label="Back to menus" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <ItemCollection :kitchen-id="id" :preview-form="previewForm" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path })

const id = String(useRoute().params.id)
const previewForm = import.meta.dev
</script>
