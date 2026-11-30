<template>
  <KitchenDetailCard v-if="data" :kitchen="data" />
  <UAlert v-else-if="error" color="error" variant="subtle" :title="message" />
  <p v-else-if="user" role="status">Loading kitchen…</p>
  <p v-else-if="ready">Sign in to open this kitchen.</p>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const session = useAuth()
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, error } = useAuthRead(`/api/kitchen/${encodeURIComponent(props.id)}/detail`)
const message = computed(() => error.value?.statusCode === 404
  ? 'Kitchen not found.'
  : 'Could not open this kitchen.')
</script>
