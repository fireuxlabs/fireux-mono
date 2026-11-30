<template>
  <section class="kitchen-review">
    <UPageHeader :as="{ title: 'h2' }" title="Items" description="Review this Kitchen’s sellable items and their saved prices and choices.">
      <template #links>
        <UButton :to="`/kitchens/${encodeURIComponent(id)}/menus`" label="Back to menus" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <p v-if="data?.source === 'dishes' && data.rows.length">Showing historical Kitchen dish records.</p>
    <template v-if="data?.rows.length">
      <UPageCard v-for="item in data.rows" :key="item.id" :title="item.name || 'Unnamed item'" :description="item.description">
        <img v-if="item.image" class="item-image" :src="item.image" alt="" loading="lazy" referrerpolicy="no-referrer">
        <dl>
          <div><dt>Item ID</dt><dd>{{ item.id }}</dd></div>
          <div><dt>Kind</dt><dd>{{ item.kind ?? 'Unspecified' }}</dd></div>
          <div>
            <dt>Base price</dt>
            <dd v-if="item.choiceGroups.some(group => group.pricing === 'full')">Set by choice</dd>
            <dd v-else>{{ item.price === undefined ? 'Unspecified' : priceLabel(item.price, item.currency) }}</dd>
          </div>
        </dl>
        <p v-if="item.invalidChoices">Stored choice groups are invalid.</p>
        <div v-for="group in item.choiceGroups" :key="group.id">
          <h3>{{ group.name }}</h3>
          <p>{{ group.pricing === 'full' ? 'Full price' : 'Add-on' }} · Min {{ group.min }} · Max {{ group.max ?? 'Unlimited' }}</p>
          <ul>
            <li v-for="option in group.options" :key="option.id">
              {{ option.label }} · {{ priceLabel(option.price, item.currency) }}
            </li>
          </ul>
        </div>
      </UPageCard>
      <p v-if="data.truncated">Showing the first 50 records.</p>
    </template>
    <UEmpty v-else-if="data" title="No items found" variant="naked" />
    <UAlert v-else-if="error" color="error" variant="subtle" :title="message" />
    <p v-else-if="user" role="status">Loading items…</p>
    <p v-else-if="ready">Sign in to view this Kitchen’s items.</p>
  </section>
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path })

const id = String(useRoute().params.id)
const session = useAuth()
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, error } = useAuthRead(`/api/kitchen/${encodeURIComponent(id)}/items`)
const message = computed(() => {
  if (error.value?.statusCode === 404) return 'Kitchen not found.'
  if (error.value?.statusCode === 503) return 'Kitchen inspection is unavailable for this Firebase target.'
  return 'Could not load this Kitchen’s items.'
})

function priceLabel(price: number, currency?: string) {
  return currency
    ? new Intl.NumberFormat('en-CH', { style: 'currency', currency, currencyDisplay: 'code' }).format(price)
    : `${price.toLocaleString('en-CH')} (currency unspecified)`
}
</script>

<style scoped>
.kitchen-review {
  display: grid;
  gap: calc(var(--spacing) * 4);
  overflow-wrap: anywhere;
}
.kitchen-review dl > div {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing);
}
.kitchen-review dt {
  color: var(--ui-text-muted);
}

.item-image {
  width: min(100%, 12rem);
  height: auto;
}
</style>
