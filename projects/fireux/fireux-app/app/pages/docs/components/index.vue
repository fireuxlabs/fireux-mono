<!-- projects/fireux/fireux-app/app/pages/docs/components/index.vue -->
<template>
  <UPage>
    <UPageHeader
      title="Components"
      description="Inspect FireUX components with example data before composing them into Apps."
    />
    <UPageBody>
      <DocsSection title="Project Cell and Pill">
        <p>The cell uses the FireUX icon as a sample logo. The standalone pill shows the same project with initials.</p>
        <ProjectCell :project="project" public-logo-src="/img/app/pwa/icon-192.png" to="#project-pill" />
        <ProjectPill id="project-pill" :project="project" />
      </DocsSection>
      <UPageCard title="System layouts" to="/docs/components/layouts" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

useHead({ title: 'Components · FireUX' })

const project = { id: 'trail-map', name: 'Trail Map', description: 'Walking routes around the lake.' }
</script>
