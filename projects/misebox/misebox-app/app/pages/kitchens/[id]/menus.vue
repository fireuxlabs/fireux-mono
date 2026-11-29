<template>
  <section class="kitchen-review">
    <UPageHeader :as="{ title: 'h2' }" title="Menus" description="Read-only preview of Menu records and publication status." />
    <template v-if="data?.rows.length">
      <UPageCard v-for="menu in data.rows" :key="menu.id" :title="menu.name || 'Unnamed menu'">
        <dl>
          <div><dt>Menu ID</dt><dd>{{ menu.id }}</dd></div>
          <div><dt>Status</dt><dd>{{ menu.status ?? 'Unspecified' }}</dd></div>
          <div><dt>Format</dt><dd>{{ menu.format ?? 'Unspecified' }}</dd></div>
          <div v-if="menu.slug"><dt>Slug</dt><dd>{{ menu.slug }}</dd></div>
        </dl>
      </UPageCard>
      <p v-if="data.truncated">Showing the first 50 records.</p>
    </template>
    <UEmpty v-else-if="data" title="No menus found" variant="naked" />
    <UAlert v-else-if="error" color="error" variant="subtle" :title="message" />
    <p v-else-if="user" role="status">Loading menus…</p>
    <p v-else-if="ready">Sign in to view this Kitchen’s menus.</p>
  </section>
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path })

const id = String(useRoute().params.id)
const session = useAuth()
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const { data, error } = useAuthRead(`/api/kitchen/${encodeURIComponent(id)}/menus`)
const message = computed(() => {
  if (error.value?.statusCode === 404) return 'Kitchen not found.'
  if (error.value?.statusCode === 503) return 'Kitchen inspection is unavailable for this Firebase target.'
  return 'Could not load this Kitchen’s menus.'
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
