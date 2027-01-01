<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Workspace/List.vue -->
<template>
  <WorkspaceWorkingIndex title="Menus" :records="menus"
    :search-text="record => [record.name, record.description].join(' ')" :open-record="menuTo" :contained="contained">
    <template v-if="$slots.actions" #actions><slot name="actions" /></template>
    <template #cell="{ record, selected, select }">
      <KitchenMenuCell :kitchen-id="kitchenId" :menu="record" :to="null" :selected="selected" @select="select" />
    </template>
    <template #focus="{ record }">
      <UCard class="record-card">
        <div class="menu-focus">
          <KitchenMenuPill :menu="record" />
          <h3 aria-live="polite">{{ record.name }}</h3>
          <p v-if="record.description">{{ record.description }}</p>
          <UButton :to="menuTo(record.id)" :prefetch="false" block size="xl" color="neutral"
            label="Open menu" trailing-icon="i-lucide-arrow-up-right" />
        </div>
      </UCard>
    </template>
    <slot />
  </WorkspaceWorkingIndex>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { MenuRead } from '../../shared/menu.model'

defineProps<{
  kitchenId: string
  contained?: boolean
  menus?: readonly MenuRead[]
  menuTo: (id: string) => RouteLocationRaw
}>()
</script>

<style scoped>
.menu-focus { display: grid; gap: 1rem; }
h3 { font-size: var(--text-2xl); font-weight: 600; line-height: 1.2; }
p { color: var(--ui-text-toned); white-space: pre-line; }
</style>
