<!-- packages/extensions/fireux-kitchens/app/Menu/components/Collection.vue -->
<template>
  <template v-if="menus">
    <UPageCard
      v-for="menu in menus.rows"
      :key="menu.id"
      :title="menu.name"
      :description="menu.format && formats[menu.format]"
    >
      <UBadge v-if="menu.status" :color="menu.status === 'published' ? 'success' : 'neutral'" variant="subtle">
        {{ statuses[menu.status] }}
      </UBadge>
    </UPageCard>
  </template>
</template>

<script setup lang="ts">
const props = defineProps<{ id?: string }>()
const { data: menus } = useKitchenMenus(props.id)

const formats = { document: 'Document menu', interactive: 'Interactive menu' }
const statuses = { draft: 'Draft', published: 'Published', archived: 'Archived' }
</script>
