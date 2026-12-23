<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Detail.vue -->
<template>
  <div class="workspace-page">
    <UBreadcrumb :items="[{ label: 'Items', to: '/workspace/items', icon: 'i-lucide-arrow-left' }, { label: item?.name ?? 'Item' }]" />
    <UAlert v-if="kitchenError" color="error" title="Could not open this Kitchen." />
    <UAlert v-else-if="error" color="error" title="Could not load Item">
      <template #actions><UButton label="Try again" color="neutral" @click="refresh()" /></template>
    </UAlert>
    <article v-else-if="item && kitchen?.identity" :key="scopeKey" class="detail-overview">
      <FirePhoto :src="item.image" :alt="item.name" />
      <KitchenItemForm v-if="editing" :item="item" label="Save Item" :submit="update" @close="editing = false" />
      <div v-else class="detail-identity">
        <KitchenItemCategory :category="item.category" />
        <h1 class="title">{{ item.name }}</h1>
        <p v-if="item.description" class="description">{{ item.description }}</p>
        <KitchenItemAvailability :item="item" :save="(available, signal) => update({ available }, signal)" />
        <UButton label="Edit Item" icon="i-lucide-pencil" color="neutral" size="xl" @click="editing = true" />
        <section v-if="item.appearsOn.length" aria-labelledby="appears-on">
          <h2 id="appears-on" class="workspace-label">Appears on</h2>
          <ULink
            v-for="menu in item.appearsOn" :key="menu.id + '/' + menu.menuItemId" raw
            :to="{ path: studioLink(menu), query: { menuItemId: menu.menuItemId } }"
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
      </div>
    </article>
    <UProgress v-else-if="status === 'pending'" aria-label="Loading Item" />
  </div>
</template>

<script setup lang="ts">
import { studioLink } from '../../../../Menu/shared/link'
import { formatPrice } from 'fireux-core/format-price'

const props = defineProps<{ itemId?: string }>()
const { kitchen, error: kitchenError, items } = useKitchenWorkspace()
const { data: item, status, error, refresh, scopeKey, update } = items.detail(() => props.itemId)
const editing = ref(false)
watch(scopeKey, () => { editing.value = false })
</script>

<style scoped>
section { width: 100%; }
h2 { margin-bottom: .5rem; }
a {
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
