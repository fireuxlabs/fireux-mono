<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Discover.vue -->
<template>
  <section class="space-y-5" aria-labelledby="discover">
    <h2 id="discover" class="text-2xl font-semibold tracking-tight">Explore published Menus</h2>
    <UAlert v-if="error" title="Could not load public Menus" color="error">
      <template #actions><UButton label="Try again" @click="refresh()" /></template>
    </UAlert>
    <UProgress v-else-if="status === 'pending'" aria-label="Loading public Menus" />
    <UPageGrid v-else-if="menus?.length">
      <ULink v-for="menu in menus" :key="menu.kitchenId + '/' + menu.id" raw
        :to="studioLink(menu.id, menu.kitchenId)" class="min-w-0">
        <KitchenMenuCard :menu="menu" :venue="menu.venue" />
      </ULink>
    </UPageGrid>
    <p v-else class="text-muted">No public Menus listed yet.</p>
  </section>
</template>

<script setup lang="ts">
import { studioLink } from '../shared/link'

useResponseHeader('Cache-Control').value = 'no-store'
const { data: menus, status, error, refresh } = await useFetch('/api/public-menu')
</script>
