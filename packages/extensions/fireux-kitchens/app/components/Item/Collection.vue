<template>
  <UAlert v-if="error" color="error" variant="subtle" :title="message" />
  <UAlert v-else-if="!ready && authError" color="error" variant="subtle" :title="authError" />
  <UEmpty v-else-if="!ready || (!data && user)" loading :title="ready ? 'Loading items…' : 'Checking sign-in…'" />
  <UEmpty v-else-if="!user" title="Sign in to view this Kitchen’s items." />
  <template v-else-if="data">
    <p v-if="data.source === 'dishes' && data.rows.length">Showing saved dishes from the historical catalogue.</p>
    <template v-if="data.rows.length">
      <UFieldGroup role="group" aria-label="Item layout">
        <UButton label="Pill" color="neutral" :variant="expanded ? 'outline' : 'solid'" :aria-pressed="!expanded" @click="expanded = false" />
        <UButton label="Card" color="neutral" :variant="expanded ? 'solid' : 'outline'" :aria-pressed="expanded" @click="expanded = true" />
      </UFieldGroup>
      <UPageGrid v-if="expanded">
        <ItemCard
          v-for="item in data.rows"
          :key="item.id"
          :item="item"
          :currency="item.currency_code"
          :to="`${path}/${encodeURIComponent(item.id)}`"
        />
      </UPageGrid>
      <div v-else class="item-pills">
        <ItemPill
          v-for="item in data.rows"
          :key="item.id"
          :item="item"
          :currency="item.currency_code"
          :to="`${path}/${encodeURIComponent(item.id)}`"
        />
      </div>
    </template>
    <UEmpty v-else title="No items yet" />
    <p v-if="data.truncated">Showing the first 50 items.</p>
  </template>
</template>

<script setup lang="ts">
const props = defineProps<{ kitchenId: string; itemsPath?: string }>()
const path = computed(() => props.itemsPath ?? `/kitchens/${encodeURIComponent(props.kitchenId)}/items`)
const expanded = ref(false)
const session = useAuth()
const authError = session?.error
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, error } = useAuthRead(`/api/kitchen/${encodeURIComponent(props.kitchenId)}/items`)
const message = computed(() => error.value?.statusCode === 404
  ? 'Kitchen not found.'
  : 'Could not load this Kitchen’s items.')
</script>

<style scoped>
.item-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-block-start: 1rem;
}
</style>
