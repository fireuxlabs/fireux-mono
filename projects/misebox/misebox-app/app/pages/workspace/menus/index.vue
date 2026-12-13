<!-- projects/misebox/misebox-app/app/pages/workspace/menus/index.vue -->
<template>
  <UPage class="menu-collection">
    <header class="menu-collection-header">
      <h2 class="title title--editorial menu-collection-title">Kitchen Menus</h2>
      <p v-if="data" class="menu-collection-summary">{{ data.kitchenName }} · {{ countLabel }}</p>
    </header>
    <UAlert v-if="error" color="error" title="Could not load Kitchen Menus" />
    <template v-else-if="data">
      <UPageBody>
      <UCollapsible :default-open="!data.rows.length">
        <UButton icon="i-lucide-plus" label="New Menu" />
        <template #content>
          <UCard><KitchenMenuForm :key="scopeKey" label="Create Menu" :submit="createMenu" /></UCard>
        </template>
      </UCollapsible>
      <UEmpty v-if="!data.rows.length" title="No Menus yet" />
      <div v-else class="menu-collection-grid">
        <KitchenMenuCard
          v-for="menu in data.rows"
          :key="menu.id"
          :name="menu.name"
          :description="menu.description"
          :item-count="menu.itemCount"
          :status="menu.published ? 'published' : 'draft'"
          :to="`/workspace/menus/${encodeURIComponent(menu.id)}`"
        />
      </div>
      </UPageBody>
    </template>
    <UProgress v-else />
  </UPage>
</template>

<script setup lang="ts">
const { kitchenId } = useKitchenWorkspace()
const { data, error, create, scopeKey } = useKitchenMenuCollection(kitchenId)
const countLabel = computed(() => {
  const count = data.value?.rows.length ?? 0
  return `${count} ${count === 1 ? 'Menu' : 'Menus'}`
})
async function createMenu(fields: { name: string; description: string }, signal: AbortSignal) {
  const menu = await create(fields, signal)
  if (menu && !signal.aborted) await navigateTo(`/workspace/menus/${encodeURIComponent(menu.id)}`)
}
</script>

<style scoped>
.menu-collection {
  container-type: inline-size;
  max-inline-size: 70rem;
  margin-inline: auto;
  padding: .375rem .25rem 2rem;
}

.menu-collection-header {
  margin-block-end: 1.5rem;
  padding-block-end: 1rem;
  border-block-end: 1px solid var(--ui-border);
}

.menu-collection-title {
  color: var(--ui-text-highlighted);
  font-size: clamp(2.5rem, 4.4cqi, 3.125rem);
}

.menu-collection-summary {
  margin-block-start: .55rem;
  color: var(--ui-text-muted);
  font-size: .875rem;
}

.menu-collection-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(17rem, 100%), 1fr));
  gap: 1.375rem;
}
</style>
