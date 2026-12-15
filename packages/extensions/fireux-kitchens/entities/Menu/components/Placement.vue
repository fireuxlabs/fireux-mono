<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Placement.vue -->
<template>
  <UCard>
    <template #header>
      <strong>{{ name ?? 'Unavailable Item' }}</strong>
    </template>
    <UFieldGroup>
      <UButton
        aria-label="Move up"
        icon="i-lucide-arrow-up"
        variant="soft"
        :disabled="busy || first"
        @click="save({ action: 'move', itemId: placement.item_id, direction: 'up' })"
      />
      <UButton
        aria-label="Move down"
        icon="i-lucide-arrow-down"
        variant="soft"
        :disabled="busy || last"
        @click="save({ action: 'move', itemId: placement.item_id, direction: 'down' })"
      />
      <UButton
        v-if="!automatic"
        label="Remove"
        icon="i-lucide-x"
        color="neutral"
        :disabled="busy"
        @click="save({ action: 'remove', itemId: placement.item_id })"
      />
    </UFieldGroup>
    <template #footer>
      <KitchenMenuPlacementPrice
        :placement="placement"
        :name="name"
        :currency="currency"
        :busy="busy"
        :save="save"
      />
    </template>
  </UCard>
</template>

<script setup lang="ts">
import type { MenuChanges, MenuPlacement } from '../server/menu.model'

defineProps<{
  automatic: boolean
  placement: MenuPlacement
  name?: string
  first: boolean
  last: boolean
  currency?: string
  busy: boolean
  save: (changes: MenuChanges) => Promise<boolean>
}>()
</script>
