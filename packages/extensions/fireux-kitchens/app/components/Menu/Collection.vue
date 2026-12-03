<!-- packages/extensions/fireux-kitchens/app/components/Menu/Collection.vue -->
<template>
  <template v-if="data">
    <UPageCard
      v-for="menu in data.rows"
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
const kitchenId = useKitchenId()
const { data } = useAuthRead(kitchenId ? `/api/kitchen/${encodeURIComponent(kitchenId)}/menus` : undefined)

const formats = { document: 'Document menu', interactive: 'Interactive menu' }
const statuses = { draft: 'Draft', published: 'Published', archived: 'Archived' }
</script>
