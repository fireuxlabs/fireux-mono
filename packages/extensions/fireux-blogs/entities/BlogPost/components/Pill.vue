<!-- packages/extensions/fireux-blogs/entities/BlogPost/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar :alt="blogPost.name" size="sm" aria-hidden="true" />
    {{ blogPost.name }}
  </span>
</template>

<script setup lang="ts">
import type { BlogPostRead } from '../shared/blog-post.model'

defineProps<{ blogPost: BlogPostRead }>()
</script>
