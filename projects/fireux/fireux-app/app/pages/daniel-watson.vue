<template>
  <UContainer class="max-w-5xl py-10 sm:py-16">
    <article class="divide-y divide-default">
      <header class="grid items-center gap-8 bg-default pb-10 md:grid-cols-5">
        <div class="md:col-span-3">
          <p class="font-mono text-xs uppercase tracking-widest text-muted">Ringgenberg, Switzerland</p>
          <h1 class="mt-4 text-5xl font-bold tracking-tighter text-highlighted sm:text-6xl lg:text-7xl">Daniel Watson</h1>
          <p class="mt-2 text-2xl font-medium tracking-tight text-blue-700 dark:text-blue-400">
            Full-stack developer &amp; chef
          </p>
          <p class="mt-5 text-lg">
            I created FireUX, a framework for building web apps. I used it to build Misebox,
            the menu editor I wanted after more than 16 years in professional kitchens.
          </p>
          <UButton to="#contact" color="neutral" class="mt-5" label="Contact and CVs" />
        </div>
        <img
          src="/images/daniel-watson-alps.png" alt="" width="1056" height="695"
          class="w-full max-w-sm justify-self-center mix-blend-multiply md:col-span-2 dark:invert dark:hue-rotate-180 dark:mix-blend-screen"
        >
      </header>

      <section>
        <h2>FireUX</h2>
        <p>
          I built <ULink to="/">FireUX</ULink> with Nuxt, Vue, TypeScript and Firebase.
          When I started a property management prototype, I reused the sign-in and navigation
          code from Misebox. Each app sets its own rules for who can edit a menu or a property portfolio.
        </p>
      </section>
      <section>
        <h2>Misebox</h2>
        <p>
          The same dish can cost more at dinner than at lunch. In
          <ULink to="https://misebox.app/">Misebox</ULink>, a chef enters the dish once and sets a
          price on each menu. I use the same Vue component for the kitchen preview and the public
          menu so the team can see what diners will see before they publish.
        </p>
      </section>
      <section>
        <h2>Working with AI</h2>
        <p>
          When I change a shared component, I use OpenAI Codex to trace which apps depend on it,
          update the code and run focused tests. I decide what belongs in the framework, review
          the changes and try the affected workflows myself.
        </p>
      </section>
      <section>
        <h2>Beyond software</h2>
        <div class="space-y-3">
          <p>
            I’ve worked in kitchens in the UK, Switzerland, Norway and Nepal, including head chef
            roles in Manchester and Kathmandu. I still take short shifts and cook private dinners
            around Interlaken, especially fondue.
          </p>
          <p>
            I earned a BSc (Hons) in Business Information Systems at the University of Chester.
            At Manchester Metropolitan University, I studied International Food Management on
            the MSc programme and earned a Postgraduate Certificate.
          </p>
        </div>
      </section>
      <section id="contact" class="scroll-mt-20">
        <h2>Work with me</h2>
        <div class="space-y-4">
          <p>
            I’m open to software projects in hospitality and other industries. For a project,
            kitchen cover or a private dinner, tell me what you have in mind.
          </p>
          <div class="flex flex-wrap gap-3">
            <UButton :to="linkedin" color="neutral" label="Contact me on LinkedIn" />
            <UButton to="/cv/daniel-watson.pdf" external download color="neutral" variant="outline" label="Developer CV (PDF)" />
            <UButton to="/cv/daniel-watson-chef.pdf" external download color="neutral" variant="outline" label="Chef CV (PDF)" />
          </div>
        </div>
      </section>
    </article>
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

const url = 'https://fireux.app/daniel-watson'
const linkedin = 'https://www.linkedin.com/in/daniel-watson-0b5b24207/'
const title = 'Daniel Watson · Creator of FireUX and Misebox'
const description = 'Daniel Watson is a full-stack developer and chef based in Ringgenberg, Switzerland. Explore FireUX, Misebox and his work with OpenAI Codex.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogUrl: url,
  ogType: 'profile',
  ogImage: 'https://fireux.app/images/daniel-watson-alps.png',
})
useHead({
  link: [{ rel: 'canonical', href: url }],
  script: [{
    type: 'application/ld+json',
    textContent: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url,
      mainEntity: {
        '@type': 'Person',
        name: 'Daniel Watson',
        jobTitle: ['Full-stack developer', 'Chef'],
        description,
        sameAs: [linkedin],
      },
    }),
  }],
})
</script>

<style scoped>
section {
  display: grid;
  gap: 0.75rem;
  padding-block: 1.75rem;
  line-height: 1.65;
}

@media (min-width: 48rem) {
  section { grid-template-columns: 1fr 2fr; }
}

h2 {
  color: var(--ui-text-highlighted);
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.2;
}

p a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
</style>
