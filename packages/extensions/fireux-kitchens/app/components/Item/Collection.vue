<template>
  <UAlert v-if="error" color="error" variant="subtle" :title="message" />
  <UAlert v-else-if="!ready && authError" color="error" variant="subtle" :title="authError" />
  <UEmpty v-else-if="!ready || (!data && user)" loading :title="ready ? 'Loading items…' : 'Checking sign-in…'" />
  <UEmpty v-else-if="!user" title="Sign in to view this Kitchen’s items." />
  <template v-else-if="data">
    <p v-if="data.source === 'dishes' && data.rows.length">Showing saved dishes from the historical catalogue.</p>
    <UPageGrid v-if="data.rows.length">
      <ItemDetailCard
        v-for="item in data.rows"
        :key="item.id"
        :item="item"
        :currency="item.currency_code"
        :to="`${path}/${encodeURIComponent(item.id)}`"
      />
    </UPageGrid>
    <UEmpty v-else title="No items yet" />
    <p v-if="data.truncated">Showing the first 50 items.</p>
  </template>
</template>

<script setup lang="ts">
const props = defineProps<{ kitchenId: string }>()
const path = `/kitchens/${encodeURIComponent(props.kitchenId)}/items`
const session = useAuth()
const authError = session?.error
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, error } = useAuthRead(`/api/kitchen/${encodeURIComponent(props.kitchenId)}/items`)
const message = computed(() => error.value?.statusCode === 404
  ? 'Kitchen not found.'
  : 'Could not load this Kitchen’s items.')
</script>
