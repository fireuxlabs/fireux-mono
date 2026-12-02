<template>
  <UPage>
    <UPageHeader :as="{ title: 'h2' }" title="Items" description="The things this Kitchen sells.">
      <template #links>
        <UButton :to="`${basePath}/menus`" label="Back to menus" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <ItemCollection :kitchen-id="id" :items-path="`${basePath}/items`" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
defineProps<{ id: string; basePath: string }>()
</script>
