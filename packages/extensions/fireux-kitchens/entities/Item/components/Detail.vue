<!-- packages/extensions/fireux-kitchens/entities/Item/components/Detail.vue -->
<template>
  <article v-if="item?.id === props.id">
    <UPageHeader class="record-summary" :title="item.name" :description="item.description">
      <template #headline>
        <KitchenItemPill :item="item" />
      </template>
    </UPageHeader>
    <UPageBody v-if="item.image">
      <FirePhoto :src="item.image" />
    </UPageBody>
  </article>
</template>

<script setup lang="ts">
const props = defineProps<{ kitchenId: string; id: string }>()
const { data: item } = await useItem(() => props.kitchenId).read(() => props.id)
</script>
