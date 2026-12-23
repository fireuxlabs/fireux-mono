<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Collection.vue -->
<template>
  <section class="workspace-page" aria-labelledby="menus-title">
    <header class="workspace-heading">
      <h1 id="menus-title" class="title">Menus</h1>
      <UModal
        v-if="menuList" :key="scopeKey" v-model:open="open" title="New Menu"
        :dismissible="!creating" :close="!creating"
      >
        <UButton label="New Menu" icon="i-lucide-plus" color="neutral" size="xl" :disabled="creating" />
        <template #body>
          <KitchenMenuForm v-if="blank" :busy="creating" :create="createMenu" @close="open = false" />
          <KitchenMenuImport v-else-if="open" :menus="menuList" :submit="create" @imported="imported = true">
            <UButton label="Create blank Menu" icon="i-lucide-file-plus" color="neutral" variant="outline" size="xl" @click="blank = true" />
          </KitchenMenuImport>
        </template>
      </UModal>
    </header>

    <UAlert v-if="error" color="error" title="Could not load Menus">
      <template #actions><UButton label="Try again" color="neutral" @click="refresh()" /></template>
    </UAlert>
    <UProgress v-else-if="status === 'pending'" aria-label="Loading Menus" />
    <UEmpty
      v-else-if="menuList?.length === 0" title="No Menus yet"
      description="Choose New Menu to start from scratch, or start with Food, Drinks and Merchandise."
    >
      <template #actions>
        <UButton label="Create default Menus" color="neutral" variant="outline" :loading="creating && !open" @click="defaults" />
      </template>
    </UEmpty>
    <UPageGrid v-else-if="menuList">
      <ULink
        v-for="menu in menuList" :key="menu.id" raw class="menu-link"
        :to="studioLink(menu, menuList)"
      >
        <KitchenMenuCard :menu="menu" />
      </ULink>
    </UPageGrid>
    <UButton
      v-if="menuList?.length && menuList.every(menu => menu.createdIndividually)"
      label="Add Food, Drinks and Merchandise" color="neutral" variant="outline" class="justify-self-start"
      :loading="creating && !open" @click="defaults"
    />
  </section>
</template>

<script setup lang="ts">
import { studioLink } from '../shared/link'
import type { Menu } from '../shared/menu.model'

const { menus } = useKitchenWorkspace()
const { data: menuList, status, error, refresh, scopeKey, create, createDefaults, creating } = menus.collection()
const toast = useToast()
const open = ref(false)
const blank = ref(false)
const imported = ref(false)
watch(open, value => {
  if (!value && imported.value) void refresh()
  blank.value = imported.value = false
})
watch(scopeKey, () => { open.value = false })

async function createMenu(fields: Pick<Menu, 'name' | 'description'>) {
  try {
    const menu = await create(fields)
    if (!menu) return false
    open.value = false
    await navigateTo(studioLink({ id: menu.id, name: fields.name }, menuList.value))
    return true
  } catch {
    toast.add({ title: 'Could not create the Menu. Try again.', color: 'error' })
    return false
  }
}

async function defaults() {
  try {
    await createDefaults()
  } catch {
    toast.add({ title: 'Could not create default Menus. Try again.', color: 'error' })
  }
}
</script>

<style scoped>
.menu-link {
  min-width: 0;
  align-self: start;
  border-radius: var(--ui-radius);
}

.menu-link:focus-visible {
  outline: 3px solid var(--ui-text-highlighted);
  outline-offset: 5px;
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .menu-link { transition: translate .2s ease; }
  .menu-link:hover { translate: 0 -.25rem; }
}
</style>
