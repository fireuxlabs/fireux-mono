<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Collection.vue -->
<template>
  <UPage class="menu-collection">
    <header class="menu-collection-header">
      <h2 class="title">Menus</h2>
      <p v-if="menus" class="menu-collection-summary"><template v-if="kitchen">{{ kitchen.name }} · </template>{{ countLabel }}</p>
    </header>
    <UAlert v-if="error || kitchenError" color="error" title="Could not load Kitchen Menus" />
    <UPageBody v-else-if="menus">
      <UEmpty v-if="!menus.length" title="No Menus yet" />
      <div v-else class="menu-collection-grid">
        <KitchenMenuCard
          v-for="menu in menus"
          :key="menu.id"
          :name="menu.name"
          :menu-id="menu.id"
          :item-count="menu.itemCount"
          :published="menu.published"
          :to="`/workspace/menus/${encodeURIComponent(menu.id)}`"
        />
      </div>
    </UPageBody>
    <UProgress v-else />
  </UPage>
</template>

<script setup lang="ts">
const { kitchenId, kitchenDetail: { data: kitchen }, error: kitchenError } = useKitchenWorkspace()
const { data: menus, error } = useKitchenMenu(kitchenId).collection()
const countLabel = computed(() => {
  const count = menus.value?.length ?? 0
  return `${count} ${count === 1 ? 'Menu' : 'Menus'}`
})
</script>

<style scoped>
.menu-collection {
  container-type: inline-size;
  max-inline-size: 70rem;
}

.menu-collection-header {
  margin-block-end: 1.5rem;
  padding-block-end: 1rem;
  border-block-end: 1px solid var(--ui-border);
}

.menu-collection-summary {
  margin-block-start: .55rem;
  color: var(--ui-text-muted);
  font-size: .875rem;
}

.menu-collection-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(.875rem, 2cqi, 1.5rem);
}

@container (max-width: 43rem) {
  .menu-collection-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@container (max-width: 20rem) {
  .menu-collection-grid { grid-template-columns: 1fr; }
}
</style>
