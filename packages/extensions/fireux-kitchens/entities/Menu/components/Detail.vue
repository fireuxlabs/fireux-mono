<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Detail.vue -->
<template>
  <div class="menu-detail">
    <UBreadcrumb :items="[{ label: 'Menus', to: '/workspace/menus' }, { label: 'Menu Studio' }]" />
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
.menu-detail {
  container: studio / inline-size;
  max-width: 80rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.35rem;
}
</style>
