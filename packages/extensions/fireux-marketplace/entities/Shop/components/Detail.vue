<!-- packages/extensions/fireux-marketplace/entities/Shop/components/Detail.vue -->
<template>
  <UPageHeader v-if="shop?.id === props.id" class="record-summary" :description="shop.description">
    <template #title>
      <ShopPill :shop="shop" />
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: shop, error } = await useShop().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
if (!shop.value) throw createError({ statusCode: 404 })
useHead({ title: () => shop.value?.name })
</script>
