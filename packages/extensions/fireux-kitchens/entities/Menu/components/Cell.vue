<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card"
    :as="{ title: 'h2' }"
    :aria-label="menu.name"
    :description="menu.description"
    :to="to ?? `/kitchens/${encodeURIComponent(kitchenId)}/menus/${encodeURIComponent(menu.id)}`"
    :prefetch="false"
  >
    <template #title>
      {{ menu.name }}
      <UIcon name="i-lucide-arrow-right" class="record-link" aria-hidden="true" />
    </template>
    <template #footer>
      <KitchenMenuPill :menu="menu" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { MenuRead } from '../shared/menu.model'

defineProps<{ kitchenId: string; menu: MenuRead; to?: RouteLocationRaw }>()
</script>
