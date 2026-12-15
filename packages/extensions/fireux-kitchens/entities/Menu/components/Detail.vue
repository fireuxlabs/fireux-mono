<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Detail.vue -->
<template>
  <UPage class="menu-detail-page">
    <UBreadcrumb :items="breadcrumb" class="menu-detail-breadcrumb" />
    <UAlert v-if="error || kitchenError" color="error" title="Could not load Kitchen Menu" />
    <div v-else-if="menu && kitchenId" class="menu-detail-spread">
      <aside>
        <UPageCard :title="menu.name" :description="menu.description || undefined" icon="i-lucide-book-open" variant="soft">
          <template #footer>
            <KitchenMenuPublishing
              :key="scopeKey"
              :menu="menu"
              :catalogue="catalogue"
              :busy="saving"
              :update="update"
            />
          </template>
        </UPageCard>
        <UNavigationMenu
          v-if="menu.sections?.length"
          aria-label="Menu contents"
          orientation="vertical"
          :items="contents"
        />
      </aside>
      <div class="menu-detail-index">
        <UCollapsible>
          <UButton label="Edit Menu details" variant="outline" icon="i-lucide-pencil" />
          <template #content>
            <KitchenMenuForm :key="`identity-${scopeKey}`" :menu="menu" :busy="saving" label="Save Menu" :submit="saveIdentity" />
          </template>
        </UCollapsible>
        <KitchenMenuItems
          :key="`placements-${scopeKey}`"
          :automatic="!!menu.catalogue"
          :placements="menu.items"
          :sections="menu.sections"
          :catalogue="catalogue"
          :catalogue-failed="!!catalogueError"
          :busy="saving"
          :update="update"
        />
      </div>
    </div>
    <UProgress v-else />
  </UPage>
</template>

<script setup lang="ts">
const props = defineProps<{ menuId?: string }>()
const { kitchenId, error: kitchenError } = useKitchenWorkspace()
const { data: menu, error, scopeKey, saving, update } = useKitchenMenu(kitchenId).detail(() => props.menuId)
const { data: choices, error: catalogueError } = useKitchenItem(() =>
  menu.value && !menu.value.catalogue ? kitchenId.value : undefined,
).collection()
const catalogue = computed(() => menu.value?.catalogue ?? choices.value)
const menus = { label: 'Menus', to: '/workspace/menus' }
const contents = computed(() => [
  ...(menu.value?.sections ?? []).map(section => ({ label: section.name, to: '#section-' + section.id })),
  { label: 'Unassigned', to: '#section-unassigned' },
])
const breadcrumb = computed(() => menu.value ? [menus, { label: menu.value.name }] : [menus])
function saveIdentity(fields: { name: string; description: string }, signal: AbortSignal) {
  return update({ action: 'edit', ...fields }, signal)
}
</script>

<style scoped>
.menu-detail-page {
  container-type: inline-size;
  max-inline-size: 70rem;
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
