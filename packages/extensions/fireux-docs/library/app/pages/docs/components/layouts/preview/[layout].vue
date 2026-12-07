<!-- packages/extensions/fireux-docs/library/app/pages/docs/components/layouts/preview/[layout].vue -->
<template>
  <WorkspaceLayout v-if="name === 'workspace'">
    <template #navigation>
      <UNavigationMenu :items="[{ label: 'Overview', active: true }]" orientation="vertical" />
    </template>
    <UPageHeader title="Page content" />
  </WorkspaceLayout>
  <NuxtLayout v-else :name="name">
    <UPageHeader title="Page content" />
  </NuxtLayout>
</template>

<script setup lang="ts">
import WorkspaceLayout from 'fireux-workspace/layouts/workspace.vue'

definePageMeta({ layout: false, key: route => route.path })

const name = useRoute().params.layout
if (name !== 'default' && name !== 'workspace' && name !== 'docs') {
  throw createError({ statusCode: 404, statusMessage: 'Layout preview not found' })
}
</script>
