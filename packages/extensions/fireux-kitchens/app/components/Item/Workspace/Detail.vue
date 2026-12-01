<template>
  <ItemDetail v-if="data" :item="data.item" :currency="data.item.currency_code">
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
        <p v-if="!data.item.choice_groups.length">No choices saved.</p>
      </template>
    </UAccordion>
  </ItemDetail>
  <UEmpty v-else-if="error?.statusCode === 404" title="Item not found" />
  <UAlert v-else-if="error" color="error" variant="subtle" title="Could not load this item." />
  <UAlert v-else-if="!ready && authError" color="error" variant="subtle" :title="authError" />
  <UEmpty v-else-if="!ready || user" loading :title="ready ? 'Loading item…' : 'Checking sign-in…'" />
  <UEmpty v-else title="Sign in to view this item." />
</template>

<script setup lang="ts">
const sections = [
  { label: 'Selling terms', slot: 'selling' as const },
  { label: 'Ingredients and recipe', content: 'No ingredient or recipe information is available in this view.' },
  { label: 'Allergens and dietary', content: 'No allergen or dietary information is available in this view.' },
  { label: 'Nutrition', content: 'No nutrition information is available in this view.' },
]

const props = defineProps<{ kitchenId: string; itemId: string }>()
const session = useAuth()
const authError = session?.error
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, error } = useAuthRead(
  `/api/kitchen/${encodeURIComponent(props.kitchenId)}/items/${encodeURIComponent(props.itemId)}/detail`,
)
</script>
