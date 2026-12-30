<!-- packages/extensions/fireux-suppliers/entities/Supplier/components/Detail.vue -->
<template>
  <UPageHeader v-if="supplier?.id === props.id" class="record-summary" :description="supplier.description">
    <template #title>
      <SupplierPill :supplier="supplier" />
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: supplier, error } = await useSupplier().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
if (!supplier.value) throw createError({ statusCode: 404 })
useHead({ title: () => supplier.value?.name })
</script>
