<!-- packages/extensions/fireux-blogs/entities/BlogPost/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="blogPost.name"
    :description="blogPost.description"
  />
</template>

<script setup lang="ts">
import type { BlogPostRead } from '../shared/blog-post.model'

defineProps<{ blogPost: BlogPostRead }>()
</script>
