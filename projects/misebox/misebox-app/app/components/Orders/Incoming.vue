<!-- projects/misebox/misebox-app/app/components/Orders/Incoming.vue -->
<template>
  <UPageHeader title="Orders" />
  <UAlert v-if="error" color="error" description="Incoming Orders are unavailable." />
  <template v-else-if="data">
    <UEmpty v-if="!data.orders.length" title="No Collection orders yet" />
    <UCard v-for="{ order, pricing, receivedAt } in data.orders" :key="order.id">
      <template #header><h2>Order #{{ order.number }}</h2></template>
      <p>Received · Collection ASAP · Pay on collection</p>
      <p v-if="receivedAt"><NuxtTime :datetime="receivedAt" date-style="medium" time-style="short" /></p>
      <p>{{ order.customer?.name }} · {{ order.customer?.phone }}</p>
      <ul>
        <li v-for="line in order.lines" :key="line.id">
          {{ line.quantity }} × {{ line.item.name }}
        </li>
      </ul>
      <p v-if="pricing">Total {{ formatPrice(pricing.total, pricing.currency) }}</p>
    </UCard>
    <p v-if="data.truncated">Showing up to 50 recent orders.</p>
  </template>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'

const props = defineProps<{ kitchenId?: string }>()
const { data, error, refresh } = useOrder({ kitchenId: props.kitchenId })

let timer: ReturnType<typeof setInterval> | undefined
function refreshVisibleOrders() {
  if (document.visibilityState === 'visible') void refresh({ dedupe: 'defer' })
}
onMounted(() => {
  timer = setInterval(refreshVisibleOrders, 5000)
  document.addEventListener('visibilitychange', refreshVisibleOrders)
})
onUnmounted(() => {
  clearInterval(timer)
  document.removeEventListener('visibilitychange', refreshVisibleOrders)
})
</script>
