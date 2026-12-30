<!-- packages/extensions/fireux-blogs/entities/BlogPost/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card"
    variant="soft"
    :as="{ title: 'h2' }"
    :description="blogPost.description"
  >
    <template #title>
      <BlogPostPill :blog-post="blogPost" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { BlogPostRead } from '../shared/blog-post.model'

defineProps<{ blogPost: BlogPostRead }>()
</script>
