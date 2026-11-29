<template>
  <NuxtPage />
</template>

<script setup lang="ts">
definePageMeta({
  layout: {
    name: 'workspace',
    props: {
      title: 'Project workspace',
      collectionTo: '/projects',
      collectionLabel: 'My projects',
    },
  },
})
</script>
