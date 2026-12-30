<!-- packages/extensions/fireux-jobs/src/runtime/pages/jobs/learn-more.vue -->
<!-- Concurrent edit — 2026-07-23 15:48 CEST — Keep the shared Jobs guide truthful about browse, profile, and employer capabilities. -->
<template>
  <UPage>
    <UPageHeader
      title="About Jobs"
      description="Browse published opportunities, prepare a professional profile, or publish a role as an employer."
    />

    <UPageBody class="pagebody">
      <section>
        <h2 class="fx-type-section-title">What you can do today</h2>
        <p>
          Explore open public roles connected to canonical employers and
          workplaces. Signed-in professionals can prepare their profile, while
          authorised employers can create, review, and publish employer-owned
          job drafts.
        </p>
      </section>

      <section>
        <h3 class="fx-type-card-title">Current capabilities</h3>
        <ul>
          <li>
            <strong>Published job directory</strong>
            &nbsp;— open public roles are projected with bounded Business and
            Place information.
          </li>
          <li>
            <strong>Employer-authored drafts</strong>
            &nbsp;— authorised employers can create and manage private drafts
            before publishing them.
          </li>
          <li>
            <strong>Professional profiles</strong>
            &nbsp;— job seekers can maintain a reusable professional profile
            without duplicating their core User identity.
          </li>
          <li>
            <strong>Applications</strong>
            Professionals can apply and employers can respond with an offer.
          </li>
        </ul>
      </section>

      <section>
        <h3 class="fx-type-card-title">Direct employment</h3>
        <p>
          The employer handles employment and payment directly. The platform
          records applications and offers.
        </p>
      </section>

      <section>
        <h3 class="fx-type-card-title">Choose your next step</h3>
        <div>
          <UButton to="/jobs" color="primary">Browse jobs</UButton>
          <UButton to="/dashboard/professional/profile" variant="soft">
            Prepare your profile
          </UButton>
          <UButton to="/jobs/manage" color="neutral" variant="ghost">
            Employer tools
          </UButton>
        </div>
      </section>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { useFireUXConfig } from 'fireux-core/runtime/app/composables/config/FireUXConfig'
import { useSeo } from 'fireux-core/runtime/composables/fireux/seo/useSeo'

definePageMeta({
  layout: 'default',
})

const { appName } = useFireUXConfig()
useSeo({
  title: `${appName} | About Jobs`,
  description:
    'Browse published opportunities, prepare a professional profile, or publish a role as an employer.',
  path: '/jobs/learn-more',
})
</script>
