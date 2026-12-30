<!-- packages/extensions/fireux-products/entities/Product/components/Detail.vue -->
<template>
  <article v-if="product?.id === props.id">
    <UPageHeader class="record-summary" :title="product.name" :description="product.description">
      <template #headline>
        <ProductPill :product="product" />
      </template>
    </UPageHeader>
    <UPageBody v-if="product.image_url">
      <img
        class="product-image"
        :src="product.image_url"
        :alt="product.image_alt ?? ''"
        referrerpolicy="no-referrer"
      >
    </UPageBody>
  </article>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: product, error } = await useProduct().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
if (!product.value) throw createError({ statusCode: 404 })
useHead({ title: () => product.value?.name })
</script>

<style scoped>
.product-image {
  width: 100%;
  max-block-size: 32rem;
  object-fit: contain;
  border-radius: var(--ui-radius);
  background: var(--ui-bg-muted);
}
</style>
