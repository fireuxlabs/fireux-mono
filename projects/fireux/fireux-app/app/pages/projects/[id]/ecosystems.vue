<!-- projects/fireux/fireux-app/app/pages/projects/[id]/ecosystems.vue -->
<template>
  <section class="project-ecosystems">
    <UPageHeader :as="{ title: 'h2' }" title="Ecosystems" />
    <template v-if="data?.length">
      <div v-for="ecosystem in data" :key="ecosystem.id">
        <EcosystemDetailCard :ecosystem="ecosystem" :title="ecosystem.name" />
        <UBadge v-if="ecosystem.status === 'inactive'" color="neutral" variant="subtle" label="Inactive" />
      </div>
    </template>
    <UEmpty v-else-if="data" title="No linked ecosystems" variant="naked" />
    <UAlert v-else-if="error" color="error" variant="subtle" :title="message" />
    <UEmpty v-else-if="user" loading role="status" title="Loading ecosystems…" variant="naked" />
    <p v-else-if="ready">Sign in to view this project's ecosystems.</p>
  </section>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'workspace',
  workspaceGreeting: useProjectWorkspace().greeting,
})

const route = useRoute()
const id = typeof route.params.id === 'string' ? route.params.id : undefined
const { capabilities } = useProjectWorkspace()
const session = useAuth()
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, error } = capabilities.ecosystems(id)
const message = computed(() => error.value?.statusCode === 404
  ? 'Project not found.'
  : 'Could not load this project’s ecosystems.')
</script>

<style scoped>
.project-ecosystems {
  display: grid;
  gap: calc(var(--spacing) * 4);
}
</style>
