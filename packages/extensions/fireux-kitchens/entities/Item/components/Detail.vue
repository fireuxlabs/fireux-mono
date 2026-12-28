<!-- packages/extensions/fireux-kitchens/entities/Item/components/Detail.vue -->
<template>
  <div class="workspace-page">
    <UBreadcrumb :items="[{ label: 'Items', to: backTo, icon: 'i-lucide-arrow-left' }, { label: item?.name ?? 'Item' }]" />
    <UAlert v-if="kitchenError" color="error" title="Could not open this Kitchen.">
      <template #actions><UButton label="Try again" @click="reload()" /></template>
    </UAlert>
    <UAlert v-else-if="error" color="error" title="Could not load Item">
      <template #actions><UButton label="Try again" color="neutral" @click="refresh()" /></template>
    </UAlert>
    <article v-else-if="item && kitchen?.identity" :key="scopeKey" class="detail-overview">
      <FirePhoto :src="item.image" :alt="item.name" />
      <div class="detail-identity">
        <KitchenItemCategory :category="item.category" />
        <h1 class="title">{{ item.name }}</h1>
        <p v-if="item.description" class="description">{{ item.description }}</p>
        <UBadge :label="item.available ? 'Available' : 'Sold out'" :color="item.available ? 'success' : 'warning'" />
        <UModal title="Edit Item" :dismissible="false" :close="false">
          <UButton label="Edit Item" icon="i-lucide-pencil" color="neutral" />
          <template #body="{ close }">
            <KitchenItemForm :item="item" :submit="(changes, signal) => items.update(props.itemId, changes, signal)" @close="close" />
          </template>
        </UModal>
        <section v-if="item.appearsOn.length" aria-labelledby="appears-on">
          <h2 id="appears-on" class="workspace-label">Appears on</h2>
          <ULink
            v-for="menu in item.appearsOn" :key="menu.id + '/' + menu.menuItemId" raw
            :to="{ path: menusTo + '/' + encodeURIComponent(menu.id), query: { menuItemId: menu.menuItemId } }"
          >
            <strong>{{ menu.name }}<template v-if="menu.menuItemName"> · {{ menu.menuItemName }}</template> <UIcon name="i-lucide-arrow-up-right" /></strong>
            <span v-if="!menu.options">{{ formatPrice(menu.price, kitchen.identity.currency, 'de-CH') ?? 'Unpriced' }}</span>
            <span v-for="option in menu.options" :key="option.id" class="price-detail">
              {{ option.name }} · {{ formatPrice(option.price, kitchen.identity.currency, 'de-CH') }}
            </span>
            <span v-for="extra in menu.extras" :key="extra.id" class="price-detail">
              {{ extra.name }} + {{ formatPrice(extra.price, kitchen.identity.currency, 'de-CH') }}
            </span>
          </ULink>
        </section>
        <p v-else class="text-sm text-muted">Not on a Menu yet. <ULink :to="menusTo" class="underline">Open Menus</ULink> to add it.</p>
      </div>
    </article>
    <UProgress v-else-if="status === 'pending'" aria-label="Loading Item" />
  </div>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'

const props = defineProps<{ itemId: string; backTo: string; menusTo: string }>()
const { kitchen, error: kitchenError, refresh: reload, items } = useKitchenWorkspace()
const { data: item, status, error, refresh, scopeKey } = items.read(() => props.itemId)
</script>

<style scoped>
.detail-overview > :deep(.photo) { height: auto; border-radius: calc(3 * var(--ui-radius)); }
.detail-identity { min-width: 0; }
@container (max-width: 42rem) {
  .detail-overview > :deep(.photo) { aspect-ratio: 3 / 2; }
}
section { width: 100%; }
h2 { margin-bottom: .5rem; }
section a {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: .4rem 1rem;
  padding-block: .875rem;
  border-top: 1px solid var(--ui-border);
  font-variant-numeric: tabular-nums;
}
strong { overflow-wrap: anywhere; }
.price-detail {
  grid-column: 1 / -1;
  color: var(--ui-text-toned);
  font-size: .875rem;
  font-weight: 550;
}
a:hover strong { text-decoration: underline; }
</style>
