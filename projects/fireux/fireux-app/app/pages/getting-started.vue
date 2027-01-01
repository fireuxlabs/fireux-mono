<!-- projects/fireux/fireux-app/app/pages/getting-started.vue -->
<template>
  <UContainer class="guide">
    <UPageHeader class="record-heading" title="Getting started"
      description="Open your Project to keep customers, enquiries and follow-ups together." />
    <UPageBody>
      <UPageGrid class="paths">
        <UPageCard icon="i-lucide-users" title="Customers and enquiries" :as="{ title: 'h2' }">
          <template #description>
            <p>Open <strong>Customers</strong> and choose a contact to see their enquiries. Each enquiry has its own stage, next action and follow-up date.</p>
            <p>In Overview, select <strong>View due enquiries</strong> to see open and accepted work that needs attention today or is overdue.</p>
          </template>
          <template #footer>
            <UButton to="/workspace" external label="Open workspace" color="neutral" size="xl" trailing-icon="i-lucide-arrow-right" />
            <UButton to="/#example" label="Try the customer example" color="neutral" variant="link" size="lg" />
          </template>
        </UPageCard>
        <UPageCard icon="i-lucide-folder" title="Project identity" :as="{ title: 'h2' }">
          <template #description>
            <p>Choose a project in <strong>Overview</strong>. Open <strong>Identity</strong> to review its name, description and logo.</p>
            <p>Anyone can browse the public <strong>Projects</strong> directory. Opening a listing shows its details without granting access to its workspace.</p>
          </template>
          <template #footer>
            <UButton to="/workspace/overview" external label="Project overview" color="neutral" size="xl" trailing-icon="i-lucide-arrow-right" />
            <UButton to="/projects" :prefetch="false" label="Browse projects" color="neutral" variant="link" size="lg" />
          </template>
        </UPageCard>
      </UPageGrid>
      <UAlert color="neutral" variant="subtle" icon="i-lucide-info" title="Preview access"
        description="Try the fictional customer example without signing in. In an existing Project, open Tasks for individual actions and Calendar for due dates and enquiry follow-ups. Access depends on your account and the app configuration." />
    </UPageBody>
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })
useSeoMeta({
  title: 'Getting started · FireUX',
  description: 'Manage customers, enquiries and follow-ups in your Project. Try the FireUX customer example without signing in.',
})

if (import.meta.server) {
  const { firebaseClient } = useRuntimeConfig().public
  if (firebaseClient) firebaseClient.anonymous = false
}
</script>

<style scoped>
.guide { max-width: 68rem; }
.paths { grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr)); }
.paths :deep([data-slot="title"]) { font-size: var(--text-2xl); letter-spacing: -.03em; }
.paths :deep([data-slot="description"]) { font-size: var(--text-base); line-height: 1.6; }
.paths :deep([data-slot="footer"]) { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; margin-top: auto; }
.paths :deep(a) { min-height: 2.75rem; }
.paths p + p { margin-top: 1rem; }
.paths strong { color: var(--ui-text-highlighted); font-weight: 600; }
</style>
