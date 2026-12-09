<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Collection.vue -->
<template>
  <UButton v-if="kitchen?.editingAvailable" label="Create draft" disabled />
  <UEmpty v-if="menus && !menus.rows.length" title="No Menus yet" />
  <template v-if="menus">
    <UPageCard
      v-for="menu in menus.rows"
      :key="menu.id"
      :title="menu.name"
      :description="menu.format && formats[menu.format]"
      :to="menu.nativeMenu && kitchen?.menuAvailable ? menuTo(menu.id) : undefined"
    >
      <UBadge v-if="menu.status" :color="menu.status === 'published' ? 'success' : 'neutral'" variant="subtle">
        {{ menu.nativeMenu && menu.status === 'draft' ? 'Private draft' : statuses[menu.status] }}
      </UBadge>
    </UPageCard>
    <p v-if="menus.truncated">Showing the first 50 Menus.</p>
  </template>
</template>

<script setup lang="ts">
const props = defineProps<{ id?: string; basePath: string }>()
const { data: kitchen } = useKitchen({ id: props.id })
const { data: menus } = useMenu({ kitchenId: props.id })

const formats = { document: 'Document menu', interactive: 'Interactive menu' }
const statuses = { draft: 'Draft', published: 'Published', archived: 'Archived' }

function menuTo(id: string) {
  return `${props.basePath.replace(/\/$/, '')}/${encodeURIComponent(id)}`
}
</script>
