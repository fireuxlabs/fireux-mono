<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Offering.vue -->
<template>
  <component :is="selectable ? 'button' : 'div'" :type="selectable ? 'button' : undefined" class="offering-row">
    <FirePhoto v-if="!selectable" :src="item?.image" />
    <span class="copy">
      <strong>{{ row.name ?? item?.name ?? 'Unavailable item' }}</strong>
      <UBadge v-if="item && !item.available" color="warning" label="Sold out" />
      <span v-if="item?.description">{{ item.description }}</span>
    </span>
    <span class="prices">
      <strong v-if="!row.options">{{ formatPrice(row.price, currency, 'de-CH') ?? 'Unpriced' }}</strong>
      <strong v-else-if="selectable">{{ row.options.length }} {{ row.options.length === 1 ? 'option' : 'options' }}</strong>
      <template v-else>
        <span v-for="option in row.options" :key="option.id">
          {{ option.name }} · {{ formatPrice(option.price, currency, 'de-CH') }}
          <small v-if="option.description">{{ option.description }}</small>
        </span>
      </template>
      <template v-if="!selectable">
        <span v-for="extra in row.extras" :key="extra.id">{{ extra.name }} + {{ formatPrice(extra.price, currency, 'de-CH') }}</span>
      </template>
    </span>
    <UIcon v-if="selectable" name="i-lucide-chevron-right" aria-hidden="true" />
  </component>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'
import type { ItemRead } from '../../Item/shared/item.model'
import type { MenuItem } from '../shared/menu.model'

defineProps<{ row: MenuItem; item?: ItemRead; currency?: string; selectable?: boolean }>()
</script>

<style scoped>
.offering-row {
  display: flex;
  align-items: center;
  width: 100%;
  gap: .75rem;
  padding: .875rem .625rem;
  border-radius: calc(2 * var(--ui-radius));
  text-align: start;
  overflow-wrap: anywhere;
}
.photo { flex: none; width: 3rem; height: 3rem; }
button { cursor: pointer; }
button:hover { background: var(--ui-bg-muted); }
button[aria-pressed="true"] { background: color-mix(in srgb, var(--ui-primary) 12%, var(--ui-bg)); }
button:focus-visible { outline: 2px solid var(--ui-text-highlighted); }
.copy, .prices { display: grid; gap: .25rem; min-width: 0; }
.copy { flex: 1; justify-items: start; }
.copy > span:not([data-slot]), small { display: block; color: var(--ui-text-toned); white-space: pre-line; }
.prices { max-width: 42%; text-align: end; }
.copy > span, .prices { font-size: var(--text-sm); }
</style>
