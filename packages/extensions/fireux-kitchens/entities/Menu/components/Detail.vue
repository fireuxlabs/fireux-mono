<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Detail.vue -->
<template>
  <div class="workspace-page">
    <UBreadcrumb :items="[{ label: 'Menus', to: '/workspace/menus', icon: 'i-lucide-arrow-left' }, { label: 'Menu Studio', slot: 'studio' }]">
      <template #studio>
        <span class="studio-name"><UIcon name="i-lucide-book-open" /> Menu Studio</span>
      </template>
    </UBreadcrumb>
    <UAlert v-if="kitchenError" color="error" title="Could not open this Kitchen." />
    <UAlert v-else-if="error || catalogueError" color="error" :title="error ? 'Could not load this Menu.' : 'Could not load the Item catalogue.'">
      <template #actions>
        <UButton label="Try again" color="neutral" @click="error ? refresh() : refreshItems()" />
      </template>
    </UAlert>
    <KitchenMenuStudio
      v-else-if="menu && catalogue && kitchenId"
      :key="scopeKey"
      :menu="menu"
      :catalogue="catalogue"
      :saving="saving"
      :update="update"
    />
    <UProgress v-else aria-label="Loading Menu" />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ menuId?: string }>()
const { kitchenId, error: kitchenError } = useKitchenWorkspace()
const { data: menu, error, refresh, scopeKey, saving, update } = useKitchenMenu(kitchenId).detail(() => props.menuId)
const { data: choices, error: catalogueError, refresh: refreshItems } = useKitchenItem(() =>
  menu.value && !menu.value.catalogue ? kitchenId.value : undefined,
).collection()
const catalogue = computed(() => menu.value?.catalogue ?? choices.value)
</script>

<style scoped>
.studio-name {
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  font-size: 1rem;
  font-weight: 650;
  letter-spacing: -.025em;
}
.studio-name > span { font-size: 1.25rem; }
</style>
