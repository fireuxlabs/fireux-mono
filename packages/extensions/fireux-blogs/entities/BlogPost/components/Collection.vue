<!-- packages/extensions/fireux-blogs/entities/BlogPost/components/Collection.vue -->
<template>
  <UPageGrid>
    <BlogPostCell
      v-for="blogPost in blogPosts"
      :key="blogPost.id"
      :blog-post="blogPost"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: blogPosts } = await useBlogPost().read()
</script>
