<!-- projects/fireux/fireux-app/app/components/Workspace/IndexLanding.vue -->
<template>
  <div class="landing">
    <UPageHero
      class="hero" orientation="horizontal"
      description="FireUX is a shared foundation for web apps that run in your browser. Start with accounts and workspaces, then add the tools your industry needs."
    >
      <template #headline>
        <UButton to="/getting-started" color="neutral" variant="outline" size="lg" label="Getting started" trailing-icon="i-lucide-arrow-right" />
      </template>
      <template #title>Build your industry<br>SaaS ecosystem<span>.</span></template>
      <template #links>
        <UButton class="workspace" to="/workspace" external label="Open workspace" size="xl" trailing-icon="i-lucide-arrow-right" />
        <UButton to="#example" label="Explore an example" color="neutral" variant="outline" size="xl" trailing-icon="i-lucide-arrow-down" />
      </template>
      <div class="flame" aria-hidden="true">
        <img src="/img/app/logo.svg" alt="" width="212" height="286">
      </div>
    </UPageHero>

    <section id="example" aria-labelledby="example-title">
      <UContainer class="example">
        <div>
          <p class="eyebrow">Project workspace</p>
          <h2 id="example-title">Customer details, in context.</h2>
          <p>Choose a customer to see their contact details without leaving the list. On your phone, the details open in a drawer.</p>
        </div>
        <WorkspaceWorkingIndex class="demo" title="Customers" :records="contacts" contained>
          <template #actions>
            <UBadge color="neutral" variant="outline" label="Fictional contacts" />
          </template>
          <template #cell="{ record, selected, select }">
            <CustomerCell :customer="record" :selected="selected" @select="select" />
          </template>
          <template #focus="{ record }">
            <CustomerInFocus :customer="record" />
          </template>
        </WorkspaceWorkingIndex>
      </UContainer>
    </section>

    <UContainer class="industry">
      <ULink to="https://misebox.app" external class="misebox" aria-label="Visit Misebox">
        <img src="/images/misebox-wordmark.png" alt="Misebox" width="768" height="192">
      </ULink>
      <div>
        <h2>From customers to kitchens.</h2>
        <p>Misebox brings the same workspace to the kitchen. Keep one catalogue of dishes and set a different price for each menu.</p>
      </div>
    </UContainer>

    <UContainer class="credits">
      <nav aria-label="FireUX">
        <ULink to="/account">My account</ULink>
        <ULink to="/projects">Projects</ULink>
        <ULink v-if="showLibrary" to="/docs/components">Components</ULink>
      </nav>
      <span>Created by <ULink to="/daniel-watson">Daniel Watson</ULink></span>
    </UContainer>
  </div>
</template>

<script setup lang="ts">
import type { CustomerRead } from 'fireux-businesses/entities/Customer/shared/customer.model'

const showLibrary = import.meta.dev
const contacts: CustomerRead[] = [
  { id: 'mira', name: 'Mira Jones', email: 'mira@example.test', phone: '+41 00 000 00 00' },
  { id: 'cedar', name: 'Cedar Design Studio' },
  { id: 'luca', name: 'Luca Meyer', email: 'luca@example.test' },
]
</script>

<style scoped>
.landing { color: var(--ui-text-toned); }
.hero :deep([data-slot="container"]) {
  padding-block: clamp(2.5rem, 5vw, 5rem);
  gap: 0;
  grid-template-columns: 3fr 2fr;
}
.hero :deep([data-slot="title"]) {
  font-size: clamp(2rem, 9.45vw, 5.35rem);
  letter-spacing: -.06em;
  line-height: 1.03;
}
.hero span { color: var(--color-orange-500); }
.hero :deep([data-slot="description"]) { max-width: 36rem; color: inherit; line-height: 1.5; }
.hero :deep([data-slot="headline"] a) { min-height: 2.75rem; }
.hero :deep([data-slot="footer"]) { margin-top: 1.75rem; }
.hero :deep([data-slot="links"]) { gap: .75rem; }
.hero :deep([data-slot="links"] > *) { min-height: 3rem; font-weight: 600; }
.workspace { background: var(--color-primary-400); color: var(--color-neutral-950); }
.workspace:hover { background: var(--color-primary-300); }
.flame { display: none; }
#example {
  scroll-margin-top: var(--ui-header-height);
  background: var(--ui-bg-muted);
  border-block: 1px solid var(--ui-border);
}
.example, .industry { display: grid; align-items: center; gap: 1.75rem; padding-block: clamp(2rem, 4vw, 3.5rem); }
.example { grid-template-columns: minmax(0, 1fr); }
.eyebrow {
  display: flex;
  align-items: center;
  gap: .75rem;
  letter-spacing: .09em;
  text-transform: uppercase;
  font-size: var(--text-xs);
  font-weight: 700;
}
.eyebrow::before { content: ''; width: 1.5rem; height: 3px; background: var(--ui-primary); }
h2 { color: var(--ui-text-highlighted); font-size: clamp(1.65rem, 2.5vw, 2.375rem); font-weight: 650; letter-spacing: -.045em; line-height: 1.12; }
.eyebrow + h2 { margin-top: 1rem; }
h2 + p { margin-top: .875rem; line-height: 1.6; max-width: 62ch; }
.demo {
  width: 100%;
  position: relative;
  contain: paint;
  padding: clamp(1rem, 2vw, 1.75rem);
  background: var(--ui-bg);
  border-radius: calc(4 * var(--ui-radius));
  border: 1px solid var(--ui-border);
  box-shadow: var(--shadow-sm);
}
.demo :deep([role="dialog"][data-state="open"]) { z-index: 1; pointer-events: auto; }
.demo :deep([data-slot="close"]) {
  min-width: 2.75rem;
  min-height: 2.75rem;
  justify-content: center;
}
.demo :deep(.heading [data-slot="title"]) { font-size: var(--text-2xl); }
.demo :deep(.working-cell [data-slot="container"]) { padding: 1rem; }
.demo :deep(.working-cell [data-slot="description"]) { margin-top: .5rem; }
.industry h2 { font-size: clamp(1.4rem, 2vw, 1.8rem); }
.misebox { display: block; width: clamp(9rem, 15vw, 12rem); padding: 1.25rem; background: #22392e; border-radius: calc(3 * var(--ui-radius)); }
.credits, nav { display: flex; align-items: center; flex-wrap: wrap; gap: 1rem; }
.credits { justify-content: space-between; padding-block: 1.5rem; border-top: 1px solid var(--ui-border); font-size: var(--text-sm); }
nav a { font-weight: 600; color: var(--ui-text-highlighted); }

@media (width >= 48rem) {
  .hero :deep([data-slot="container"]) { display: grid; align-items: center; }
  .hero :deep([data-slot="title"]) { font-size: min(6.1vw, 5.25rem); }
  .flame { position: relative; display: grid; place-items: center; align-self: stretch; }
  .flame::before {
    content: '';
    position: absolute;
    inset: -15% 0;
    background: radial-gradient(color-mix(in srgb, var(--ui-primary) 42%, var(--ui-border)) 1px, transparent 1.5px) center / 17px 17px;
    mask-image: radial-gradient(ellipse, black 26%, transparent 72%);
  }
  .flame img { width: 46%; position: relative; filter: drop-shadow(0 1rem 2rem color-mix(in srgb, var(--ui-primary) 20%, transparent)); }
  .industry { grid-template-columns: 1fr 2fr; }
}
@media (width >= 72rem) {
  .example { grid-template-columns: 1fr minmax(49rem, 70%); gap: 2.5rem; }
}
@media (width < 32rem) {
  .hero :deep([data-slot="links"]) { gap: .5rem; }
  .hero :deep([data-slot="links"] > *) { font-size: var(--text-sm); }
  .demo :deep(.heading [data-slot="title"]) { font-size: var(--text-xl); }
  .demo :deep(.heading [data-slot="wrapper"]) { gap: .375rem; }
}
</style>
