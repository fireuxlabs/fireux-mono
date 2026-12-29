<!-- projects/sharer/kjordi/app/pages/index.vue -->
<template>
  <UMain>
    <UPageHero title="Kjordy">
      <template #headline>
        <UAvatar src="/img/app/logo.png" alt="Kjordy" size="3xl" />
      </template>
      <ShareProfilePublicLinks />
    </UPageHero>
  </UMain>
</template>

<script setup lang="ts">
import ShareProfilePublicLinks from 'fireux-sharer/runtime/share-profile/components/PublicLinks.vue'

definePageMeta({ layout: false })

useSeoMeta({
  title: 'Kjordy',
  description: 'Kjordy',
})
</script>
