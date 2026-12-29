<!-- projects/slap/interlaken-bike-tours/app/pages/index.vue -->
<template>
  <LandingHome />
</template>

<script setup lang="ts">
import { pageSeo } from '~/content/seo'

definePageMeta({
  layout: 'default',
})

const page = pageSeo('/')

useSeoMeta({
  title: page.title,
  description: page.description,
  ogImage: '/img/app/thumbnail.png',
})
</script>
