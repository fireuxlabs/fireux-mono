<!-- projects/werkbox/werkbox-app/app/pages/categories/cleaning.vue -->
<!-- Concurrent edit — 2026-07-21 12:17 CEST — Cleanbox-to-Werkbox app migration: add cleaning as a neutral Werkbox category. -->
<template>
  <UPage>
    <UButton to="/" variant="link"> Werkbox </UButton>
    <UPageHeader
      title="Cleaning"
      description="What to check when comparing cleaning roles."
      headline="Practical work · Cleaning"
    />
    <UPageBody>
      <figure>
        <img
          src="/img/landing/practical-work-hero-v2.png"
          alt="A professional preparing a modern shared workspace"
          width="1717"
          height="916"
        />
      </figure>

      <section class="pagebody">
        <h2 class="fx-type-section-title">Keep places ready for people</h2>
        <p class="fx-type-body">
          Before applying, check the named employer, workplace, shift times and
          duties. Employers manage the application and employment relationship directly.
        </p>
      </section>
      <UPageCard title="Hiring a team?" description="Compare Werkbox plans for employers." to="/pricing" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'landing',
})

useSeoMeta({
  title: 'Cleaning · Werkbox',
  description:
    'Find cleaning jobs, skilled professionals, and service organisations through Werkbox.',
})
</script>
