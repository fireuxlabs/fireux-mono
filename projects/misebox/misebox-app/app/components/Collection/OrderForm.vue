<!-- projects/misebox/misebox-app/app/components/Collection/OrderForm.vue -->
<template>
  <UPageHeader :title="menu.name" description="Collection as soon as possible · Pay on collection" />
  <template v-if="receipt">
    <UAlert title="Order received" :description="`Your order reference is #${receipt.number}. Pay when you collect.`" />
    <UButton :to="`/collection/${kitchenId}`" label="Back to Collection" />
  </template>
  <template v-else-if="menu.currency">
    <UEmpty v-if="!menu.items.length" title="No Items available for Collection" />
    <UPageGrid v-else>
      <UPageCard v-for="item in menu.items" :key="item.id" :title="item.name" :description="item.description">
        <p>{{ formatPrice(item.price, menu.currency) }}</p>
        <UFieldGroup :aria-label="`Quantity for ${item.name}`">
          <UButton :aria-label="`Remove one ${item.name}`" label="−" :disabled="!quantities[item.id] || pending" @click="adjust(item.id, -1)" />
          <output :aria-label="`${item.name} quantity`">{{ quantities[item.id] ?? 0 }}</output>
          <UButton :aria-label="`Add one ${item.name}`" label="+" :disabled="quantities[item.id] === 99 || pending" @click="adjust(item.id, 1)" />
        </UFieldGroup>
      </UPageCard>
    </UPageGrid>

    <UCard v-if="basket.length">
      <template #header><h2>Basket</h2></template>
      <ul>
        <li v-for="item in basket" :key="item.id">
          {{ item.quantity }} × {{ item.name }} · {{ formatPrice(lineCents(item) / 100, menu.currency) }}
        </li>
      </ul>
      <p>Total {{ formatPrice(total, menu.currency) }}</p>

      <UForm :state="customer" :disabled="pending" @submit="submit">
        <UFormField label="Name" name="name" required>
          <UInput v-model="customer.name" autocomplete="name" maxlength="80" required />
        </UFormField>
        <UFormField label="Contact phone" name="phone" required>
          <UInput v-model="customer.phone" type="tel" autocomplete="tel" maxlength="32" required />
        </UFormField>
        <UButton label="Submit Order" type="submit" :loading="pending" :disabled="refreshNeeded || basket.length > 25" />
      </UForm>
      <p v-if="basket.length > 25">Choose up to 25 distinct Items per Order.</p>
    </UCard>
    <UAlert v-if="notice" :description="notice" />
    <UAlert v-if="error" color="error" :description="error" />
    <UButton v-if="refreshNeeded" label="Refresh Menu" color="neutral" @click="refreshMenu" />
  </template>
  <UEmpty v-else title="Collection ordering unavailable" />
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'

type MenuItem = { id: string; name: string; description?: string; price: number }
type BasketItem = MenuItem & { quantity: number }
const props = defineProps<{
  kitchenId: string
  menuId: string
  menu: { name: string; currency?: string; items: MenuItem[] }
}>()
const emit = defineEmits<{ refresh: [] }>()

const quantities = reactive<Record<string, number>>(Object.create(null))
const customer = reactive({ name: '', phone: '' })
const pending = ref(false)
const error = ref('')
const notice = ref('')
const refreshNeeded = ref(false)
const receipt = ref<{ number: string }>()
let attempt: { signature: string; requestId: string } | undefined

const basket = computed(() => props.menu.items.flatMap(item =>
  quantities[item.id] ? [{ ...item, quantity: quantities[item.id]! }] : [],
))
const lineCents = (item: BasketItem) => Math.round(item.price * 100) * item.quantity
const total = computed(() => basket.value.reduce((sum, item) => sum + lineCents(item), 0) / 100)

watch(() => props.menu, (menu) => {
  for (const id of Object.keys(quantities)) {
    if (!menu.items.some(item => item.id === id)) delete quantities[id]
  }
  if (refreshNeeded.value) {
    refreshNeeded.value = false
    error.value = ''
    notice.value = 'Menu refreshed. Review your basket before submitting.'
  }
})

function adjust(id: string, delta: number) {
  quantities[id] = Math.max(0, Math.min(99, (quantities[id] ?? 0) + delta))
}

function refreshMenu() {
  emit('refresh')
}

async function submit() {
  if (pending.value || refreshNeeded.value || !basket.value.length || basket.value.length > 25) return

  const values = {
    menuId: decodeURIComponent(props.menuId),
    currency: props.menu.currency,
    customer: { name: customer.name.trim(), phone: customer.phone.trim() },
    lines: basket.value.map(({ id, quantity, price }) => ({ itemId: id, quantity, price })),
  }
  const signature = JSON.stringify(values)
  if (attempt?.signature !== signature) attempt = { signature, requestId: crypto.randomUUID() }

  pending.value = true
  error.value = ''
  notice.value = ''
  try {
    receipt.value = await $fetch(`/api/public-collection/${props.kitchenId}/orders`, {
      method: 'POST', body: { ...values, requestId: attempt.requestId }, retry: 0,
    })
  } catch (cause) {
    const failure = cause as { statusCode?: number; statusMessage?: string }
    refreshNeeded.value = failure.statusCode === 409 || failure.statusCode === 404
    error.value = ([400, 404, 409].includes(failure.statusCode ?? 0) && failure.statusMessage)
      || 'Could not confirm the Order. Retry this basket to check the result.'
  } finally {
    pending.value = false
  }
}
</script>
