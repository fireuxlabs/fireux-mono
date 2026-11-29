<template>
  <section class="kitchen-review">
    <UPageHeader :as="{ title: 'h2' }" title="Services" description="Read-only preview of Kitchen service configuration. Customer checkout and kiosk are unavailable here." />
    <p v-if="data?.label">Saved section name: {{ data.label }}</p>
    <p v-if="data?.source === 'legacy-services' && data.rows.length">Showing historical service configuration.</p>
    <template v-if="data?.rows.length">
      <UPageCard v-for="service in data.rows" :key="service.id" :title="service.name || 'Unnamed service'">
        <dl>
          <div><dt>Service ID</dt><dd>{{ service.id }}</dd></div>
          <div><dt>Configured state</dt><dd>{{ service.enabled === true ? 'Enabled' : service.enabled === false ? 'Disabled' : 'Unspecified' }}</dd></div>
          <div><dt>Menu IDs</dt><dd>{{ service.menuIds.join(', ') || 'None' }}</dd></div>
        </dl>
        <ul v-if="service.interactions.length">
          <li v-for="(interaction, index) in service.interactions" :key="index">
            {{ interaction.type.replaceAll('_', ' ') }} · {{ interaction.enabled ? 'Enabled in configuration' : 'Disabled in configuration' }}
          </li>
        </ul>
      </UPageCard>
      <p v-if="data.truncated">Showing the first 50 records.</p>
    </template>
    <UEmpty v-else-if="data" title="No services found" variant="naked" />
    <UAlert v-else-if="error" color="error" variant="subtle" :title="message" />
    <p v-else-if="user" role="status">Loading services…</p>
    <p v-else-if="ready">Sign in to view this Kitchen’s services.</p>
  </section>
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path })

const id = String(useRoute().params.id)
const session = useAuth()
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, error } = useAuthRead(`/api/kitchen/${encodeURIComponent(id)}/services`)
const message = computed(() => {
  if (error.value?.statusCode === 404) return 'Kitchen not found.'
  if (error.value?.statusCode === 503) return 'Kitchen inspection is unavailable for this Firebase target.'
  return 'Could not load this Kitchen’s services.'
})
</script>

<style scoped>
.kitchen-review {
  display: grid;
  gap: calc(var(--spacing) * 4);
  overflow-wrap: anywhere;
}
.kitchen-review dl > div {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing);
}
.kitchen-review dt {
  color: var(--ui-text-muted);
}
</style>
