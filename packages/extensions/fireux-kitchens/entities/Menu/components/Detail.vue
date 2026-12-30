<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Detail.vue -->
<template>
  <article v-if="menu?.id === props.id">
    <UPageHeader :title="menu.name" :description="menu.description">
      <template #headline>
        <KitchenMenuPill :menu="menu" />
      </template>
    </UPageHeader>
  </article>
  <UEmpty v-else-if="status !== 'pending'" icon="i-lucide-lock-keyhole" title="Menu unavailable" />
</template>

<script setup lang="ts">
const props = defineProps<{ kitchenId: string; id: string }>()
const { data: menu, status } = await useMenu(() => props.kitchenId).read(() => props.id)
</script>
