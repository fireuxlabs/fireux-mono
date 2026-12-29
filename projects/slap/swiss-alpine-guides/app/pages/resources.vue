<!-- projects/slap/swiss-alpine-guides/app/pages/resources.vue -->
<template><InformationDetail :page="page" /></template>
<script setup lang="ts">
import { informationPages } from '~/content/site-information'
definePageMeta({ layout: 'landing', colorMode: 'light' })
const page = informationPages.resources!
useAlpinePage({ title: `${page.title} | Swiss Alpine Guides`, description: page.description, path: page.path })
</script>
