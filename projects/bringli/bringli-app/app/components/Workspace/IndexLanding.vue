<!-- projects/bringli/bringli-app/app/components/Workspace/IndexLanding.vue -->
<template>
  <div class="landing">
    <UPageHero
      class="landing-hero" orientation="horizontal"
      headline="Bringli · Local supply"
      description="Plan a local delivery round around the products you supply, the customers you serve and the days you can deliver."
    >
      <template #title>From supplier<br>to doorstep<span>.</span></template>
      <template #links>
        <UButton to="/workspace/overview" :prefetch="false" label="Workspace overview" size="xl" color="neutral" trailing-icon="i-lucide-arrow-right" />
      </template>
      <img class="landing-art" src="/img/landing/supply-operations-hero-v1.png" alt="A supplier and a customer checking fresh produce" width="1600" height="1000">
    </UPageHero>

    <UContainer class="landing-steps">
      <UPageFeature
        icon="i-lucide-store" title="Supplier"
        description="Choose a delivery area and identify the first customers you can serve reliably."
      />
      <UPageFeature
        icon="i-lucide-package" title="Products"
        description="Decide which products to offer and how to pack them. Catalogue management is planned."
      />
      <UPageFeature
        icon="i-lucide-truck" title="Delivery"
        description="Plan realistic delivery windows with customers. Live ordering and dispatch are still in development."
      />
    </UContainer>
  </div>
</template>
