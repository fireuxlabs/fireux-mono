<!-- projects/templates/fireux-template/app/pages/index.vue -->
<template>
  <UContainer>
    <UPageHeader
      :headline="metaContent.app.name"
      title="Your neutral FireUX app starter"
      :description="metaContent.copy.promise_html"
      :links="links"
    />
  </UContainer>
</template>

<script setup lang="ts">
import { metaContent } from '../meta'

const routes = useRouter().getRoutes()
const links = [
  { label: 'Open Products', to: '/products' },
  { label: 'Open Blog', to: '/blog', variant: 'outline' as const },
].filter(link => routes.some(route => route.path === link.to))

useSeoMeta(metaContent.seo)
</script>
