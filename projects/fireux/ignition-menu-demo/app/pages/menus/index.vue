<!-- projects/fireux/ignition-menu-demo/app/pages/menus/index.vue -->
<template>
  <UContainer>
    <UPageHeader title="Menus" description="Published demonstration Menus" />
    <UPageBody>
      <UEmpty v-if="status === 'pending'" loading title="Loading Menus…" />
      <UAlert v-else-if="error" title="The demonstration catalogue is unavailable." color="neutral">
        <template #actions><UButton label="Try again" @click="refresh()" /></template>
      </UAlert>
      <UPageGrid v-else-if="menus?.length">
        <UPageCard
          v-for="menu in menus"
          :key="JSON.stringify([menu.kitchenId, menu.id])"
          :title="menu.name"
          :description="menu.venue"
          :to="`/menus/${encodeURIComponent(menu.kitchenId)}/${encodeURIComponent(menu.id)}`"
        />
      </UPageGrid>
      <UEmpty v-else title="No demonstration Menus have been published." />
    </UPageBody>
  </UContainer>
</template>

<script setup lang="ts">
const { data: menus, error, status, refresh } = await useFetch('/api/public-menu', { retry: 0 })
if (import.meta.server && error.value) setResponseStatus(error.value.statusCode ?? 503)
useSeoMeta({ title: 'Browse demonstration Menus' })
</script>
