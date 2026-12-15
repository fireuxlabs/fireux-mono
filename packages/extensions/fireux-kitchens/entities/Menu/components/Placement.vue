<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Placement.vue -->
<template>
  <UPageCard variant="ghost">
    <UUser
      :name="item?.name ?? 'Unavailable Item'"
      :avatar="item?.image ? { src: item.image } : undefined"
      :to="item ? '/workspace/items/' + encodeURIComponent(item.id) : undefined"
      size="xl"
    />
    <USelect
      v-if="choices.length > 1"
      :aria-label="'Section for ' + item?.name"
      :items="choices"
      :model-value="placement.section_id ?? 'unassigned'"
      :disabled="busy"
      @update:model-value="save({ action: 'assign', itemId: placement.item_id, sectionId: $event === 'unassigned' ? null : $event })"
    />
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
    <UCollapsible :unmount-on-hide="false">
      <UButton icon="i-lucide-pencil" variant="outline" :label="placement.price === undefined ? 'Set a price' : formatPrice(placement.price, currency)" />
      <template #content>
        <KitchenMenuPlacementPrice
          :placement="placement"
          :name="item?.name"
          :currency="currency"
          :busy="busy"
          :save="save"
        />
      </template>
    </UCollapsible>
  </UPageCard>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'
import type { KitchenItem } from '../../Kitchen/records/Item/shared/item.model'
import type { MenuChanges, MenuPlacement } from '../shared/menu.model'

defineProps<{
  automatic: boolean
  placement: MenuPlacement
  item?: KitchenItem
  choices: { label: string; value: string }[]
  first: boolean
  last: boolean
  currency?: string
  busy: boolean
  save: (changes: MenuChanges) => Promise<boolean>
}>()
</script>
