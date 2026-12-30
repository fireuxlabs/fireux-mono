<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Detail.vue -->
<template>
  <article v-if="menu?.id === props.id">
    <UPageHeader class="record-summary" :title="menu.name" :description="menu.description">
      <template #headline>
        <KitchenMenuPill :menu="menu" />
      </template>
    </UPageHeader>
  </article>
</template>

<script setup lang="ts">
const props = defineProps<{ kitchenId: string; id: string }>()
const { data: menu } = await useMenu(() => props.kitchenId).read(() => props.id)
</script>
