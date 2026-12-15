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
          :key="`${scopeKey}:${menu.id}`"
          :menu="menu"
        >
          <KitchenMenuPublishing
            cover :menu-id="menu.id" :name="menu.name" :published="menu.published"
            :count="menu.itemCount" :busy="saving" :change="(action, signal) => publish(menu.id, action, signal)"
          />
        </KitchenMenuCard>
        <div v-for="offer in opportunities" :key="offer.id" :class="['opportunity', offer.id]">
          <div>
            <UIcon :name="offer.icon" aria-hidden="true" />
            <h3>{{ offer.label }}</h3>
            <span><UIcon name="i-lucide-lock-keyhole" aria-hidden="true" /> Paid feature</span>
          </div>
        </div>
        <button class="opportunity create" disabled>
          <span><UIcon name="i-lucide-plus" aria-hidden="true" /> Create Menu</span>
        </button>
      </div>
    </UPageBody>
    <UProgress v-else />
  </UPage>
</template>

<script setup lang="ts">
const { kitchenId, kitchenDetail: { data: kitchen }, error: kitchenError } = useKitchenWorkspace()
const { data: menus, error, scopeKey, saving, publish } = useKitchenMenu(kitchenId).collection()
// Opportunities have no Menu record, route or editing authority.
const opportunities = computed(() => [
  { id: 'christmas', label: 'Christmas', icon: 'i-lucide-snowflake' },
  { id: 'specials', label: 'Specials', icon: 'i-lucide-sparkles' },
].filter(offer => !menus.value?.some(menu =>
  menu.id === offer.id || menu.name.trim().toLowerCase() === offer.id,
)))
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

.opportunity {
  container-type: inline-size;
  aspect-ratio: 4 / 5;
  border-radius: var(--ui-radius);
  background: color-mix(in srgb, currentColor 9%, var(--ui-bg));
}

.christmas { color: light-dark(#275744, #a6d8bd); }
.specials { color: light-dark(#70415e, #edb9d7); }

.opportunity > div {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  padding: 9% 8%;
}

.opportunity > div > span:first-child { font-size: 10cqi; }
.opportunity h3 { font-size: 12cqi; letter-spacing: -.045em; font-weight: 600; }
.opportunity span:last-child {
  display: flex;
  align-items: center;
  gap: .5rem;
  font-size: clamp(.8rem, 4.4cqi, 1rem);
  font-weight: 500;
}

.create {
  display: grid;
  place-items: center;
  color: var(--ui-text-muted);
  border: 1px dashed var(--ui-border-accented);
  background: transparent;
  cursor: not-allowed;
}

@container (max-width: 43rem) {
  .menu-collection-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@container (max-width: 20rem) {
  .menu-collection-grid { grid-template-columns: 1fr; }
}
</style>
