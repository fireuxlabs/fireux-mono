<template>
  <UAlert v-if="error" color="error" variant="subtle" :title="message" />
  <UAlert v-else-if="!ready && authError" color="error" variant="subtle" :title="authError" />
  <UEmpty v-else-if="!ready || (!data && user)" loading :title="ready ? 'Loading items…' : 'Checking sign-in…'" />
  <UEmpty v-else-if="!user" title="Sign in to view this Kitchen’s items." />
  <template v-else-if="data">
    <ItemForm v-if="data.editingAvailable && creating" :kitchen-id="kitchenId" @saved="openItem" @cancel="creating = false" />
    <div v-else-if="data.editingAvailable">
      <UButton label="New item" @click="creating = true" />
    </div>
    <p v-if="data.source === 'dishes' && data.rows.length">Showing saved dishes from the historical catalogue.</p>
    <UPageGrid v-if="data.rows.length">
      <ItemDetailCard
        v-for="item in data.rows"
        :key="item.id"
        :item="item"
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
const creating = ref(false)

watch(user, () => { creating.value = false }, { flush: 'sync' })

const message = computed(() => error.value?.statusCode === 404
  ? 'Kitchen not found.'
  : 'Could not load this Kitchen’s items.')

async function openItem(item: { id: string }) {
  creating.value = false
  await navigateTo(`${path}/${encodeURIComponent(item.id)}`)
}
</script>
