<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Offering.vue -->
<template>
  <button type="button" class="flex min-w-0 flex-1 items-center gap-3 rounded-md py-3 text-left hover:bg-muted">
    <span class="photo-frame size-12 shrink-0 rounded-md"><FirePhoto :src="item?.image" /></span>
    <span class="min-w-0 flex-1 wrap-anywhere">
      <strong>{{ row.name ?? item?.name ?? 'Unavailable Item' }}</strong>
      <UBadge v-if="item && !item.available" color="warning" label="Sold out" />
      <span v-if="!row.options" class="block text-sm">{{ formatPrice(row.price, currency, 'de-CH') ?? 'Unpriced' }}</span>
      <span v-for="option in row.options" :key="option.id" class="block text-sm">
        {{ option.name }} · {{ formatPrice(option.price, currency, 'de-CH') }}
      </span>
      <span v-for="extra in row.extras" :key="extra.id" class="block text-sm text-muted">
        {{ extra.name }} + {{ formatPrice(extra.price, currency, 'de-CH') }}
      </span>
    </span>
    <UIcon name="i-lucide-pencil" class="shrink-0 text-muted" />
  </button>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'
import type { KitchenItem } from '../../Item/shared/item.model'
import type { MenuItem } from '../shared/menu.model'

defineProps<{ row: MenuItem; item?: KitchenItem; currency?: string }>()
</script>
