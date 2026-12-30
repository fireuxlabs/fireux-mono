<!-- packages/extensions/fireux-blogs/entities/BlogPost/components/Detail.vue -->
<template>
  <UPageHeader v-if="blogPost?.id === props.id" class="record-summary" :description="blogPost.description">
    <template #title>
      <BlogPostPill :blog-post="blogPost" />
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: blogPost, error } = await useBlogPost().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
if (!blogPost.value) throw createError({ statusCode: 404 })
useHead({ title: () => blogPost.value?.name })
</script>
