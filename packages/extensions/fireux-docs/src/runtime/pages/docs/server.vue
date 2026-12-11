<template>
  <UPage>
    <UPageHeader
      title="Server"
      description="Run protected commands on the server."
    />

    <UPageBody>
      <UPageSection title="Protect writes">
        <p>
          A FireUX route hands protected writes to a named command owned by the
          App or package. The server verifies the caller and checks their
          permission for the exact target before making a change.
        </p>
      </UPageSection>

      <UPageSection title="Framework basics">
        <p>
          <ULink to="https://nuxt.com/docs/4.x/directory-structure/server"
            >Nuxt server routes</ULink
          >
          ·
          <ULink to="https://nuxt.com/docs/4.x/getting-started/data-fetching"
            >Nuxt data fetching</ULink
          >
        </p>
      </UPageSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs', title: 'Server' })
useSeoMeta({
  title: 'Server · FireUX Docs',
  description: 'Protected FireUX server commands.',
})
</script>
