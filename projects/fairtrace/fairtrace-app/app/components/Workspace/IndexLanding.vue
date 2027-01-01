<!-- projects/fairtrace/fairtrace-app/app/components/Workspace/IndexLanding.vue -->
<template>
  <div class="landing">
    <UPageHero
      class="landing-hero" orientation="horizontal"
      headline="FairTrace · Investigations"
      description="Keep a separate workspace for each client. Explore the directory with fictional details only. Leave real case information out of this preview."
    >
      <template #title>Start with<br>the client<span>.</span></template>
      <template #links>
        <UButton to="/clients" :prefetch="false" label="Browse clients" size="xl" color="neutral" trailing-icon="i-lucide-arrow-right" />
      </template>
      <div class="landing-art" aria-hidden="true"><AppWordmark /></div>
    </UPageHero>

    <UContainer class="landing-steps">
      <UPageFeature
        icon="i-lucide-contact" title="Client"
        description="Open a fictional client to review the name and description that identify the workspace."
      />
      <UPageFeature
        icon="i-lucide-folder-open" title="Cases"
        description="Planned case files will separate individual instructions from the same client."
      />
      <UPageFeature
        icon="i-lucide-search" title="Investigation"
        description="A future investigation view will keep findings and next steps with the case they concern."
      />
    </UContainer>
  </div>
</template>

<style scoped>
.landing-art {
  display: grid;
  place-items: center;
  background: radial-gradient(color-mix(in srgb, var(--ui-primary) 28%, transparent) 1px, transparent 1.5px) center / 17px 17px var(--ui-bg);
}
.landing-art :deep(.app-wordmark) { inline-size: 65%; block-size: auto; }
</style>
