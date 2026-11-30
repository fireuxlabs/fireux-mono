<template>
  <UPage>
    <UPageHeader
      :as="{ title: 'h2' }"
      title="Services"
      description="Review the saved ways customers can access this Kitchen’s menus. Ordering and checkout are unavailable in this preview."
    >
      <template #links>
        <UButton :to="'/kitchens/' + encodeURIComponent(id) + '/menus'" label="View menus" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <p v-if="data?.source === 'legacy-services' && data.rows.length">Showing historical service configuration.</p>
      <template v-if="data?.rows.length">
        <UPageCard v-for="service in data.rows" :key="service.id" :title="service.name || 'Unnamed service'">
          <UBadge color="neutral" variant="subtle">
            {{ service.enabled === undefined ? 'Configuration unknown' : service.enabled ? 'Enabled in configuration' : 'Disabled in configuration' }}
          </UBadge>
          <p>{{ service.menuIds.length }} linked {{ service.menuIds.length === 1 ? 'menu' : 'menus' }}</p>
          <ul v-if="service.interactions.length" aria-label="Saved interactions">
            <li v-for="(interaction, index) in service.interactions" :key="index">
              {{ interaction.type.replaceAll('_', ' ') }} · {{ interaction.enabled ? 'Enabled' : 'Disabled' }}
            </li>
          </ul>
        </UPageCard>
        <p v-if="data.truncated">Showing the first 50 services.</p>
      </template>
      <UEmpty v-else-if="data" title="No services found" variant="naked" />
      <UAlert v-else-if="error" color="error" variant="subtle" :title="message" />
      <p v-else-if="!ready || user" role="status">{{ ready ? 'Loading services…' : 'Checking sign-in…' }}</p>
      <p v-else>Sign in to view this Kitchen’s services.</p>
    </UPageBody>
  </UPage>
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
