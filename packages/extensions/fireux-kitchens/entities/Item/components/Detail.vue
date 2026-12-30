<!-- packages/extensions/fireux-kitchens/entities/Item/components/Detail.vue -->
<template>
  <article v-if="item?.id === props.id">
    <UPageHeader :title="item.name" :description="item.description">
      <template #headline>
        <KitchenItemPill :item="item" />
      </template>
    </UPageHeader>
    <UPageBody v-if="item.image">
      <FirePhoto :src="item.image" />
    </UPageBody>
  </article>
  <UEmpty v-else-if="status !== 'pending'" icon="i-lucide-lock-keyhole" title="Item unavailable" />
</template>

<script setup lang="ts">
const props = defineProps<{ kitchenId: string; id: string }>()
const { data: item, status } = await useItem(() => props.kitchenId).read(() => props.id)
</script>
