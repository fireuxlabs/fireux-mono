<template>
  <UAccordion :items="[{ label: 'Component reference', slot: 'reference' }]">
    <template #reference>
      <DocsComponentsUsage :usage="reference.usage" />
      <DocsComponentsProps :props="reference.props" />
      <DocsComponentsModel :model="reference.model" />
      <DocsComponentsSourceFiles :files="reference.files" />
    </template>
  </UAccordion>
</template>

<script setup lang="ts">
defineProps<{
  reference: {
    usage: string
    props: { prop: string; type: string; required: string; description: string }[]
    model: string
    files: string[]
  }
}>()
</script>
