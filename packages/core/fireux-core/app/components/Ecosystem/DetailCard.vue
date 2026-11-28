<template>
  <UCard>
    <template #header><h2>Ecosystem</h2></template>

    <UPageCard :description="ecosystem.description">
      <template #title>
        <h3>{{ ecosystem.name }}</h3>
      </template>
      <template v-if="ecosystem.image_url" #leading>
        <UAvatar :src="ecosystem.image_url" :alt="ecosystem.name" />
      </template>
      <template v-if="ecosystem.website_url" #footer>
        <UButton
          :to="ecosystem.website_url"
          variant="link"
          label="Visit website"
        />
      </template>
    </UPageCard>
  </UCard>
</template>

<script setup lang="ts">
defineProps<{
  ecosystem: {
    name: string
    description?: string
    image_url?: string
    website_url?: string
  }
}>()
</script>
