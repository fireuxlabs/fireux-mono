<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card working-cell menu-cell"
    :as="{ title: 'h2' }"
    :aria-label="menu.name"
    :description="menu.description"
    :to="to === null ? undefined : to ?? `/kitchens/${encodeURIComponent(kitchenId)}/menus/${encodeURIComponent(menu.id)}`"
    :prefetch="false"
  >
    <template #title>
      {{ menu.name }}
      <button v-if="to === null" type="button" :aria-label="menu.name" :aria-pressed="selected" @click="$emit('select')">
        <UIcon name="i-lucide-chevron-right" aria-hidden="true" />
      </button>
      <span v-else class="record-link" aria-hidden="true"><UIcon name="i-lucide-arrow-up-right" /></span>
    </template>
    <template #footer>
      <KitchenMenuPill :menu="menu" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { MenuRead } from '../shared/menu.model'

defineProps<{ kitchenId: string; menu: MenuRead; to?: RouteLocationRaw | null; selected?: boolean }>()
defineEmits<{ select: [] }>()
</script>

<style scoped>
.menu-cell :deep([data-slot="description"]) { white-space: pre-line; }
</style>
