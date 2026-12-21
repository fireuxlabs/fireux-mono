<!-- packages/extensions/fireux-docs/src/runtime/pages/docs/layouts.vue -->
<template>
  <UPage>
    <UPageHeader
      title="Layouts"
      description="Share presentation across pages with native Nuxt layouts."
    />

    <UPageBody>
      <UPageSection title="Application composition">
        <p>
          Each Workspace App renders <code>NuxtPage</code> inside
          <code>NuxtLayout</code> and Nuxt UI’s <code>UApp</code>.
        </p>
      </UPageSection>

      <UPageSection title="Workspace presentation">
        <p>
          The shared <code>workspace</code> layout presents the dashboard.
          Each App supplies its Footer. FireUX and Misebox override Navigation.
        </p>
        <p>
          The Workspace parent page selects this layout and renders
          <code>NuxtPage</code> inside <code>ClientOnly</code>. Entry creates
          no AppUser, Entity or reference. Sign-in belongs to Account.
        </p>
        <UCard variant="subtle">
          <pre><code>{{ example }}</code></pre>
        </UCard>
      </UPageSection>

      <UPageSection title="Framework basics">
        <p>
          <ULink to="https://nuxt.com/docs/4.x/directory-structure/app/layouts"
            >Nuxt layouts</ULink
          >
          ·
          <ULink to="https://ui.nuxt.com/docs/components/app"
            >Nuxt UI App</ULink
          >
        </p>
      </UPageSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs', title: 'Layouts' })
useSeoMeta({
  title: 'Layouts · FireUX Docs',
  description: 'How the shared Workspace layout and nested pages fit together.',
})

const example = `definePageMeta({ layout: 'workspace' })`
</script>
