<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Detail.vue -->
<template>
  <article v-if="menu?.id === props.id">
    <UPageHeader class="record-summary" :title="menu.name" :description="menu.description">
      <template #headline>
        <KitchenMenuPill :menu="menu" />
      </template>
    </UPageHeader>
    <UPageBody>
      <KitchenMenuSections :menu="menu" />
    </UPageBody>
  </article>
  <ClientOnly v-else>
    <UProgress v-if="status === 'pending'" aria-label="Loading menu" />
    <UEmpty v-else title="Menu unavailable for this account" />
  </ClientOnly>
</template>

<script setup lang="ts">
const props = defineProps<{ kitchenId: string; id: string }>()
const { data: menu, status } = await useMenu(() => props.kitchenId).read(() => props.id)
</script>
