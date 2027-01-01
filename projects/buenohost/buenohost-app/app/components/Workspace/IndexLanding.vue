<!-- projects/buenohost/buenohost-app/app/components/Workspace/IndexLanding.vue -->
<template>
  <div class="landing">
    <UPageHero
      class="landing-hero" orientation="horizontal"
      headline="BuenoHost · Hosting"
      description="Start with the property your guests have booked. Give it a name they’ll recognise and describe what makes it distinct."
    >
      <template #title>A place to stay.<br>A clear welcome<span>.</span></template>
      <template #links>
        <UButton to="/properties" :prefetch="false" label="Browse properties" size="xl" color="neutral" trailing-icon="i-lucide-arrow-right" />
      </template>
      <img class="landing-art" src="/img/landing/guest-operations-hero-v1.png" alt="A host welcoming a guest with luggage" width="1600" height="1000">
    </UPageHero>

    <UContainer class="landing-steps">
      <UPageFeature
        icon="i-lucide-house" title="Property"
        description="Open a property to check its name and description before a guest arrives."
      />
      <UPageFeature
        icon="i-lucide-key-round" title="Guest information"
        description="Planned guides will bring directions, key collection and house notes together for each property."
      />
      <UPageFeature
        icon="i-lucide-moon" title="During the stay"
        description="The next step is a guest view for everyday questions, from Wi-Fi to checkout."
      />
    </UContainer>
  </div>
</template>
