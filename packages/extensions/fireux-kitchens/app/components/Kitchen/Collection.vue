<template>
  <section v-if="user" class="kitchen-collection" :aria-label="showHeading ? 'My kitchens' : undefined">
    <h2 v-if="showHeading">My kitchens</h2>
    <UAlert v-if="error" color="error" variant="subtle" title="Could not load your kitchens." />
    <p v-if="!error && !kitchens" role="status">Loading kitchens…</p>
    <p v-if="kitchens && !kitchens.length">No kitchens are available for this account.</p>
    <ul v-if="kitchens?.length" class="kitchen-list">
      <li v-for="kitchen in kitchens" :key="kitchen.id">
        <UButton
          :to="`/kitchens/${encodeURIComponent(kitchen.id)}`"
          :label="kitchen.name"
          color="neutral"
          variant="outline"
        />
      </li>
    </ul>
    <slot name="inspection" :response="data" />
    <KitchenCreate v-if="creationEnabled" :key="user.uid" @created="addKitchen" />
  </section>
  <p v-else-if="ready">Sign in to view your kitchens.</p>
</template>

<script setup lang="ts">
import type { InternalApi } from 'nitropack/types'

withDefaults(defineProps<{ creationEnabled: boolean; showHeading?: boolean }>(), {
  showHeading: true,
})
type CreatedKitchen = InternalApi['/api/kitchen/create']['post']

const session = useAuth()
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, error } = useAuthRead('/api/kitchen/collection')
const created = shallowRef<CreatedKitchen[]>([])
const kitchens = computed(() => {
  if (!data.value && !created.value.length) return
  const byId = new Map(data.value?.map(kitchen => [kitchen.id, kitchen]))
  for (const kitchen of created.value) byId.set(kitchen.id, kitchen)
  return Array.from(byId.values()).sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id))
})

watch(user, () => { created.value = [] }, { flush: 'sync' })

function addKitchen(kitchen: CreatedKitchen) {
  created.value = [...created.value, kitchen]
}
</script>

<style scoped>
.kitchen-collection, .kitchen-list {
  display: grid;
  gap: calc(var(--spacing) * 3);
}
</style>
