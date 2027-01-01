<!-- projects/misebox/misebox-app/app/components/Workspace/IndexLanding.vue -->
<template>
  <div class="landing">
    <UPageHero
      class="landing-hero" orientation="horizontal"
      headline="Misebox · Kitchens"
      description="Keep each dish in one place. Put it on the lunch and dinner menus at different prices, and mark it sold out across both with one switch."
    >
      <template #title>One catalogue.<br>Many menus<span>.</span></template>
      <template #links>
        <UButton to="/workspace/items" :prefetch="false" label="Open items" size="xl" color="neutral" trailing-icon="i-lucide-arrow-right" />
      </template>
      <img class="landing-art" src="/img/item/tortilla-study.jpg" alt="Golden tortilla on a serving plate" width="1200" height="800">
    </UPageHero>

    <UContainer class="landing-steps">
      <UPageFeature
        icon="i-lucide-utensils" title="Catalogue"
        description="Give each dish a name, description and photo. Reuse it whenever the menu changes."
      />
      <UPageFeature
        icon="i-lucide-book-open" title="Menu"
        description="Group dishes into sections and set prices, sizes and extras for each menu."
      />
      <UPageFeature
        icon="i-lucide-eye" title="Guest view"
        description="Preview the menu as a guest would see it. A draft stays private while you review it."
      />
    </UContainer>
  </div>
</template>
