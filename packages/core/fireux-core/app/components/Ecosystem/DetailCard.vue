<template>
  <UPageCard as="section" :description="ecosystem.description" variant="soft">
    <template v-if="ecosystem.image_url" #leading>
      <UAvatar :src="ecosystem.image_url" alt="" size="lg" />
    </template>

    <template #title>
      <h2>{{ title ?? `Part of ${ecosystem.name}` }}</h2>
    </template>

    <template v-if="ecosystem.website_url" #footer>
      <UButton :to="ecosystem.website_url" color="neutral" variant="outline" label="Visit ecosystem website" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
  ecosystem: {
    name: string
    description?: string
    image_url?: string
    website_url?: string
  }
}>()
</script>
