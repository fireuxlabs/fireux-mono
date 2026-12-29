<!-- projects/sharer/sharer-app/app/pages/shared/index.vue -->
<template>
  <UMain>
    <UPageHero title="Sharer">
      <ShareProfilePublicLinks />
    </UPageHero>
  </UMain>
</template>

<script setup lang="ts">
import ShareProfilePublicLinks from 'fireux-sharer/runtime/share-profile/components/PublicLinks.vue'

useSeoMeta({ title: 'Shared', robots: 'noindex, nofollow' })
</script>
