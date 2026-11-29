<template>
  <ProjectDetailCard v-if="data" :project="data" />
  <UAlert v-else-if="error" color="error" variant="subtle" :title="message" />
  <p v-else-if="user" role="status">Loading project…</p>
  <p v-else-if="ready">Sign in to open this project.</p>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const session = useAuth()
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, error } = useAuthRead(`/api/project/${encodeURIComponent(props.id)}/detail`)
const message = computed(() => error.value?.statusCode === 404
  ? 'Project not found.'
  : 'Could not open this project.')
</script>
