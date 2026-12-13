<!-- projects/misebox/misebox-app/app/pages/workspace/menus/[menuId].vue -->
<template>
  <UPage class="menu-detail-page">
    <UBreadcrumb :items="breadcrumb" class="menu-detail-breadcrumb" />
    <UAlert v-if="error" color="error" title="Could not load Kitchen Menu" />
    <div v-else-if="menu && kitchenId" class="menu-detail-spread">
      <UPageCard :title="menu.name" :description="menu.description || undefined" icon="i-lucide-book-open" variant="soft">
        <template #footer>
          <KitchenMenuPublishing :key="scopeKey" :menu="menu" :kitchen-id="kitchenId" :busy="saving" :update="update" />
        </template>
      </UPageCard>
      <div class="menu-detail-index">
        <UCollapsible>
          <UButton label="Edit Menu details" variant="outline" icon="i-lucide-pencil" />
          <template #content>
            <KitchenMenuForm :key="`identity-${scopeKey}`" :menu="menu" :busy="saving" label="Save Menu" :submit="saveIdentity" />
          </template>
        </UCollapsible>
        <KitchenMenuItems :key="`placements-${scopeKey}`" :kitchen-id="kitchenId" :placements="menu.items" :busy="saving" :update="update" />
      </div>
    </div>
    <UProgress v-else />
  </UPage>
</template>

<script setup lang="ts">
const route = useRoute()
const menuId = computed(() => typeof route.params.menuId === 'string' ? route.params.menuId : undefined)
const { kitchenId } = useKitchenWorkspace()
const { data: menu, error, scopeKey, saving, update } = useKitchenMenuDetail(kitchenId, menuId)
const menus = { label: 'Menus', to: '/workspace/menus' }
const breadcrumb = computed(() => menu.value ? [menus, { label: menu.value.name }] : [menus])
function saveIdentity(fields: { name: string; description: string }, signal: AbortSignal) {
  return update({ action: 'edit', ...fields }, signal)
}
</script>

<style scoped>
.menu-detail-page {
  container-type: inline-size;
  max-inline-size: 70rem;
  margin-inline: auto;
  padding: clamp(.75rem, 3.3vw, 3rem) .25rem 2rem;
}

.menu-detail-breadcrumb {
  margin-block-end: 1.5rem;
  padding-block-end: 1.5rem;
  border-block-end: 1px solid var(--ui-border);
}

.menu-detail-spread {
  display: grid;
  gap: 1.5rem;
}

.menu-detail-index :deep(.menu-detail-section) {
  display: flex;
  align-items: flex-start;
  gap: clamp(1rem, 2.2cqi, 2rem);
  min-block-size: 5.45rem;
  padding: .625rem .625rem 1rem;
}

.menu-detail-index :deep(.menu-detail-section + .menu-detail-section) {
  padding-block-start: .875rem;
  border-block-start: 1px solid var(--ui-border);
}

.menu-detail-index :deep(.menu-detail-section-icon) {
  flex: none;
  margin-block-start: .45rem;
  color: color-mix(in oklab, var(--ui-primary) 75%, var(--ui-text));
}

.menu-detail-index :deep(h3) {
  color: var(--ui-text-highlighted);
  font-size: 1.75rem;
}

.menu-detail-index :deep(p) {
  margin-block-start: .125rem;
  color: var(--ui-text-toned);
  font-size: .9375rem;
  line-height: 1.5;
}

@container (min-width: 48rem) {
  .menu-detail-breadcrumb { margin-block-end: 2.75rem; }

  .menu-detail-spread {
    grid-template-columns: minmax(0, 39fr) minmax(0, 58fr);
    gap: 2.5rem;
  }
}
</style>
