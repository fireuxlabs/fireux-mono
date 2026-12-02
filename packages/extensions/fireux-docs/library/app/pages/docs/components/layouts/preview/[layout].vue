<template>
  <component :is="layouts[layout]" v-bind="layoutProps">
    <UPageHeader title="Page content" />
  </component>
</template>

<script setup lang="ts">
import { LayoutsDefault, LayoutsDocs, LayoutsWorkspace } from '#components'

definePageMeta({ layout: false, key: route => route.path })

const layouts = {
  default: LayoutsDefault,
  workspace: LayoutsWorkspace,
  docs: LayoutsDocs,
}
const name = useRoute().params.layout
if (name !== 'default' && name !== 'workspace' && name !== 'docs') {
  throw createError({ statusCode: 404, statusMessage: 'Layout preview not found' })
}
const layout = name
const layoutProps = {
  default: {},
  workspace: { title: 'Workspace', navigation: [{ label: 'Overview', active: true }] },
  docs: { navigation: [{ label: 'Introduction', active: true }] },
}[layout]
</script>
