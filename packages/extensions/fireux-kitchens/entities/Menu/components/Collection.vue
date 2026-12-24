<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Collection.vue -->
<template>
  <UAlert v-if="membershipError || kitchenError || error" color="error" title="Could not load Menus">
    <template #actions>
      <UButton label="Try again" color="neutral" @click="membershipError ? acquire() : kitchenError ? reload() : refresh()" />
    </template>
  </UAlert>
  <UProgress v-else-if="status === 'pending' || membership === 'pending'" aria-label="Loading Menus" />
  <p v-else-if="current && !entityId && !canCreate" class="text-muted">Menu creation is unavailable for this account.</p>
  <UEmpty v-else-if="list?.length === 0" title="No Menus yet" />
  <UPageGrid v-else-if="entityId && covers.length">
    <ULink v-for="menu in covers" :key="menu.id" raw class="min-w-0 rounded-md focus-visible:outline-2"
      :to="destination(menu.id, entityId)">
      <KitchenMenuCard :menu="menu" />
    </ULink>
  </UPageGrid>
</template>

<script setup lang="ts">
defineProps<{ destination: (menuId: string, kitchenId: string) => string }>()
const { entityId, current, status: membership, refresh: acquire, error: membershipError } = useWorkspace()
const { menus, canCreate, error: kitchenError, refresh: reload } = useKitchenWorkspace()
const { data: list, status, error, refresh } = menus.collection()
const covers = computed(() => [...(list.value ?? [])].sort((a, b) =>
  Number(b.published) - Number(a.published) || Number(!!b.itemCount) - Number(!!a.itemCount)))
</script>
