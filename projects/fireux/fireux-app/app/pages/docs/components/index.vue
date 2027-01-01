<!-- projects/fireux/fireux-app/app/pages/docs/components/index.vue -->
<template>
  <UPage>
    <UPageHeader title="Components" description="Explore the components behind FireUX with fictional records and working Vue examples." />
    <UPageBody>
      <UPageGrid>
        <UPageCard title="Business" icon="i-lucide-contact-round" to="/docs/components/business"
          description="Compare contact cards, initials and enquiry stages." />
        <UPageCard title="Working Index" icon="i-lucide-panels-left-right" to="/docs/components/working-index"
          description="Select an enquiry and see its details beside the list or in a drawer." />
        <UPageCard title="System layouts" icon="i-lucide-panels-top-left" to="/docs/components/layouts"
          description="Inspect the Default, Workspace and Docs layouts." />
      </UPageGrid>
      <DocsSection title="Project Cell and Pill">
        <p>The card uses a sample logo. Select it to find the same project with initials.</p>
        <DocsExample :code="projectCode">
          <ProjectCell :project="project" public-logo-src="/img/app/pwa/icon-192.png" to="#project-pill" />
          <ProjectPill id="project-pill" :project="project" />
        </DocsExample>
      </DocsSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Components · FireUX' })
if (import.meta.server) {
  const { firebaseClient } = useRuntimeConfig().public
  if (firebaseClient) firebaseClient.anonymous = false
}

const project = { id: 'trail-map', name: 'Trail Map', description: 'Walking routes around the lake.' }
const projectCode = `<ProjectCell :project="project" public-logo-src="/img/app/pwa/icon-192.png" to="#project-pill" />
<ProjectPill id="project-pill" :project="project" />`
</script>
