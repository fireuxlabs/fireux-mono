<template>
  <UPage>
    <UPageHeader :as="{ title: 'h2' }" title="Overview" description="Review this Kitchen’s menus and service setup." />
    <UPageBody>
      <KitchenDetail :id="id" :key="id" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
const route = useRoute()
const id = computed(() => String(route.params.id))
</script>
