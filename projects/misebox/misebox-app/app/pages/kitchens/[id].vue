<template>
  <NuxtPage />
</template>

<script setup lang="ts">
definePageMeta({
  layout: {
    name: 'workspace',
    props: {
      title: 'Kitchen workspace',
      collectionTo: '/kitchens',
      collectionLabel: 'My kitchens',
    },
  },
})
</script>
