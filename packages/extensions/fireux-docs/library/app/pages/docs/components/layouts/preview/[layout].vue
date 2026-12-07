<!-- packages/extensions/fireux-docs/library/app/pages/docs/components/layouts/preview/[layout].vue -->
<template>
  <NuxtLayout :name="name">
    <UPageHeader title="Page content" />
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false, key: route => route.path })

const name = useRoute().params.layout
if (name !== 'default' && name !== 'workspace' && name !== 'docs') {
  throw createError({ statusCode: 404, statusMessage: 'Layout preview not found' })
}
</script>
