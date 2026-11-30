<template>
  <UPage>
    <UPageHeader :as="{ title: 'h2' }" title="Menus" description="Review this Kitchen’s menus and their recorded publication status.">
      <template #links>
        <UButton :to="'/kitchens/' + encodeURIComponent(id) + '/items'" label="View items" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <template v-if="data?.rows.length">
        <UPageCard
          v-for="menu in data.rows"
          :key="menu.id"
          :title="menu.name || 'Unnamed menu'"
          :description="menu.format && formats[menu.format]"
        >
          <UBadge :color="menu.status === 'published' ? 'success' : 'neutral'" variant="subtle">
            {{ menu.status ? statuses[menu.status] : 'Status unknown' }}
          </UBadge>
        </UPageCard>
        <p v-if="data.truncated">Showing the first 50 menus.</p>
      </template>
      <UEmpty v-else-if="data" title="No menus found" variant="naked" />
      <UAlert v-else-if="error" color="error" variant="subtle" :title="message" />
      <p v-else-if="!ready || user" role="status">{{ ready ? 'Loading menus…' : 'Checking sign-in…' }}</p>
      <p v-else>Sign in to view this Kitchen’s menus.</p>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path })

const id = String(useRoute().params.id)
const session = useAuth()
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, error } = useAuthRead(`/api/kitchen/${encodeURIComponent(id)}/menus`)
const formats = { document: 'Document menu', interactive: 'Interactive menu' }
const statuses = { draft: 'Draft', published: 'Published', archived: 'Archived' }
const message = computed(() => {
  if (error.value?.statusCode === 404) return 'Kitchen not found.'
  if (error.value?.statusCode === 503) return 'Kitchen inspection is unavailable for this Firebase target.'
  return 'Could not load this Kitchen’s menus.'
})
</script>
