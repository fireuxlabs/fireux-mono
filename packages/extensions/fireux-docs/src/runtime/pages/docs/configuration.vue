<!-- packages/extensions/fireux-docs/src/runtime/pages/docs/configuration.vue -->
<template>
  <UPage>
    <UPageHeader
      title="App configuration"
      description="Set your App’s identity, connect it to an Ecosystem, and choose its FireUX packages."
    />

    <UPageBody>
      <UPageSection title="Configure FireUX">
        <p>
          Use <code>defineNuxtConfig</code> in <code>nuxt.config.ts</code>.
          Extend the native Ecosystem layer, which brings in Core, and list
          only the additional layers your App uses.
        </p>
        <UCard variant="subtle">
          <pre><code>{{ example }}</code></pre>
        </UCard>
      </UPageSection>

      <UPageSection title="Set your App’s identity">
        <p>
          Set <code>runtimeConfig.public.fireux.appId</code> to the configured
          App ID. Core checks the active App record against the Ecosystem.
          Keep the database selection in server configuration.
        </p>
        <p>
          Main Apps and tenants use the same Nuxt configuration mechanism.
          Add Workspace only when the App provides a management surface.
        </p>
      </UPageSection>

      <UPageSection id="app-assets" title="Add your artwork">
        <p>
          Each App owns eight files in <code>public/img/app/</code>. Replace the
          starter artwork with exports from your approved brand.
        </p>
        <ul class="fx-list-stack">
          <li><code>logo.png</code>: exactly 512×512.</li>
          <li>
            <code>wordmark-light.png</code> and <code>wordmark-dark.png</code>:
            matching canvases, at least 256×64 and at least 3:1.
          </li>
          <li><code>cover.png</code>: 16:9, at least 1280×720.</li>
          <li><code>thumbnail.png</code>: exactly 1200×630.</li>
          <li>
            <code>favicon.ico</code>: one ICO containing PNG images at 16, 32,
            48 and 64 pixels square.
          </li>
          <li>
            <code>pwa/icon-192.png</code> and <code>pwa/icon-512.png</code>:
            exactly 192×192 and 512×512.
          </li>
        </ul>
        <p>
          All files except the ICO are PNGs. Light and dark name the wordmark’s
          intended surface. Keep the same artwork and spacing in both.
        </p>
        <p>
          Review the artwork on light and dark backgrounds. Declare
          <code>/img/app/favicon.ico</code> in the App’s Nuxt head configuration.
          From the repository root, run:
        </p>
        <UCard variant="subtle">
          <pre><code>pnpm check:assets</code></pre>
        </UCard>
        <p>
          Add an App directory to check just that App. CI runs the same check
          for missing, corrupt, or incorrectly sized files. Review the
          approved artwork and its contrast in the rendered App.
        </p>
      </UPageSection>

      <UPageSection title="Presentation">
        <p>
          Keep Nuxt UI settings, navigation and your optional semantic
          <code>theme</code> palette and typography in
          <code>app/app.config.ts</code>. Core uses that same theme for the
          browser theme colour and PWA manifest. Keep it out of
          <code>nuxt.config.ts</code>.
        </p>
      </UPageSection>

      <UPageSection title="Framework basics">
        <p>
          <ULink to="https://nuxt.com/docs/4.x/guide/going-further/layers">
            Nuxt layers</ULink
          >,
          <ULink to="https://nuxt.com/docs/guide/concepts/modules"
            >Nuxt modules</ULink
          >, and
          <ULink
            to="https://ui.nuxt.com/docs/getting-started/theme/design-system"
          >
            Nuxt UI theming</ULink
          >.
        </p>
      </UPageSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { useSeo } from 'fireux-core/runtime/composables/fireux/seo/useSeo'

definePageMeta({ layout: 'docs', title: 'App configuration' })
useSeo({
  title: 'App configuration · FireUX Docs',
  description: 'Set the identity, layers, and modules for a FireUX App.',
  path: '/docs/configuration',
  image: '/img/app/cover.png',
})

const example = `export default defineNuxtConfig({
  extends: ['fireux-fireux/nuxt'],
  runtimeConfig: {
    public: { fireux: { appId: 'fireux-blank' } },
  },
})`
</script>
