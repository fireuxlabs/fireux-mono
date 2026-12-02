<template>
  <UPage>
    <UPageHeader :as="{ title: 'h2' }" title="Overview" />
    <UPageBody>
      <KitchenDetail :id="kitchenId" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
defineProps<{ kitchenId: string }>()
</script>
