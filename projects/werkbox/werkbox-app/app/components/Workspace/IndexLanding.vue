<!-- projects/werkbox/werkbox-app/app/components/Workspace/IndexLanding.vue -->
<template>
  <div class="landing">
    <UPageHero
      class="landing-hero" orientation="horizontal"
      headline="Werkbox · Service agencies"
      description="Explore how an agency can turn a customer brief into a clear assignment. Start with cleaning work, where the place, hours and duties all matter."
    >
      <template #title>The right team<br>for the job<span>.</span></template>
      <template #links>
        <UButton to="/workspace/overview" :prefetch="false" label="Workspace overview" size="xl" color="neutral" trailing-icon="i-lucide-arrow-right" />
      </template>
      <img class="landing-art" src="/img/landing/practical-work-hero-v3.png" alt="Two colleagues reviewing a job on a tablet" width="1600" height="1000">
    </UPageHero>

    <UContainer class="landing-steps">
      <UPageFeature
        icon="i-lucide-building" title="Agency"
        description="Agree on the site, hours and duties with the customer before assigning the work."
      />
      <UPageFeature
        icon="i-lucide-users" title="Team"
        description="Team management is planned so an agency can match the skills of its staff to the work."
      />
      <UPageFeature
        icon="i-lucide-clipboard-list" title="Assignments"
        description="A future assignment view will connect the customer, site and duties. No jobs are posted here."
      />
    </UContainer>
  </div>
</template>
