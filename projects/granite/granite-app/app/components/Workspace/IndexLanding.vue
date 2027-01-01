<!-- projects/granite/granite-app/app/components/Workspace/IndexLanding.vue -->
<template>
  <div class="landing">
    <UPageHero
      class="landing-hero" orientation="horizontal"
      headline="Granite · Property portfolios"
      description="A city centre rental and a long-term family investment might belong in different portfolios. Name each portfolio and describe what it holds."
    >
      <template #title>See the whole<br>portfolio<span>.</span></template>
      <template #links>
        <UButton to="/portfolios" :prefetch="false" label="Browse portfolios" size="xl" color="neutral" trailing-icon="i-lucide-arrow-right" />
      </template>
      <img class="landing-art" src="/img/landing/property-operations-hero-v1.png" alt="Two property managers inspecting an entrance" width="1600" height="1000">
    </UPageHero>

    <UContainer class="landing-steps">
      <UPageFeature
        icon="i-lucide-folders" title="Portfolio"
        description="Give each investment strategy a place of its own. Open the directory to review portfolio descriptions."
      />
      <UPageFeature
        icon="i-lucide-building-2" title="Properties"
        description="Property links are planned so you can see which buildings belong to each portfolio."
      />
      <UPageFeature
        icon="i-lucide-layout-dashboard" title="Overview"
        description="A future overview will bring those holdings together for a portfolio review."
      />
    </UContainer>
  </div>
</template>
