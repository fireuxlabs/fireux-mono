<!-- projects/misebox/la-tap-berne/app/components/LaTapBerne/MenuAccess.vue -->
<template>
  <UButton v-if="menu" label="Open menu on Misebox" :to="menu" external icon="i-lucide-utensils" />
  <UEmpty v-else title="Ask us for today’s menu" :description="laTapBerneContent.brand.address">
    <template #actions><UButton label="Find us" to="/location" /></template>
  </UEmpty>
</template>

<script setup lang="ts">
import { laTapBerneContent } from '../../content/site'

const menu = publishedMenuLink(useRuntimeConfig().public.menuUrl)
</script>
