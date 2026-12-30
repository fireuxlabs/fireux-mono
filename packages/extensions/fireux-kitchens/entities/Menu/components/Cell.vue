<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :as="{ title: 'h2' }"
    :title="menu.name"
    :description="menu.description"
    :to="`/kitchens/${encodeURIComponent(kitchenId)}/menus/${encodeURIComponent(menu.id)}`"
    :prefetch="false"
  >
    <template #footer>
      <KitchenMenuPill :menu="menu" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { MenuRead } from '../shared/menu.model'

defineProps<{ kitchenId: string; menu: MenuRead }>()
</script>
