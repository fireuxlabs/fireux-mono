<!-- packages/extensions/fireux-kitchens/app/components/Item/Workspace/Detail.vue -->
<template>
  <ItemDetail v-if="data" :item="data.item" :currency="data.item.currency_code">
    <template v-if="data.item.choice_groups.length">
      <USeparator />
      <UAccordion :items="sections">
        <template #selling>
          <div v-for="group in data.item.choice_groups" :key="group.id">
            <h3>{{ group.name }}</h3>
            <ul>
              <li v-for="option in group.options" :key="option.id">
                {{ option.label }} · {{ formatItemPrice(option.price, data.item.currency_code) }}
              </li>
            </ul>
          </div>
        </template>
      </UAccordion>
    </template>
  </ItemDetail>
</template>

<script setup lang="ts">
const sections = [
  { label: 'Selling terms', slot: 'selling' as const },
]

const kitchenId = useKitchenId()
const { meta, params } = useRoute()
const routeItemId = meta.kitchenFromRoute ? params.itemId : params.id
const itemId = typeof routeItemId === 'string' ? routeItemId : undefined

const { data } = useAuthRead(
  kitchenId && itemId
    ? `/api/kitchen/${encodeURIComponent(kitchenId)}/items/${encodeURIComponent(itemId)}/detail`
    : undefined,
)
</script>
