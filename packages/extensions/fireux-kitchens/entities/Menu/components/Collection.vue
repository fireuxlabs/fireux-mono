<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Collection.vue -->
<template>
  <UButton v-if="menuList?.length === 0" label="Create default menus" loading-auto @click="createDefaults" />
  <UPageGrid v-else>
    <ULink
      v-for="menu in menuList"
      :key="menu.id"
      :to="'/workspace/menus/' + encodeURIComponent(menu.id)"
      raw
      class="menu-link"
    >
      <KitchenMenuCard :menu="menu" />
    </ULink>
  </UPageGrid>
</template>

<script setup lang="ts">
const { menus } = useKitchenWorkspace()
const { data: menuList, refresh } = menus.collection()
const toast = useToast()

async function createDefaults() {
  try {
    if (await menus.createDefaults()) await refresh()
  } catch {
    toast.add({ title: 'Could not create default menus.', color: 'error' })
  }
}
</script>

<style scoped>
.menu-link {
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
