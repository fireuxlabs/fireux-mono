<template>
  <UPage>
    <UPageHeader
      title="App detail card"
      description="Present a previously acquired FireUX App."
    />
    <UPageBody>
      <AppDetailCard :app="app" />
      <h2>Usage</h2>
      <pre><code>{{ example }}</code></pre>
      <p>
        Use this component in an App that extends fireux-core/layer.
        Pass an App with its document ID and name.
        Tagline, description, role, status, media and social_links are optional.
        The caller acquires the record. The card selects the media and links it renders.
      </p>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs', title: 'App detail card' })

const app = {
  id: 'example-app',
  name: 'Example App',
  tagline: 'A FireUX App profile',
  description: 'This card renders a local documentation fixture.',
  role: 'standalone',
  status: 'active',
  social_links: { website: 'https://example.com/' },
} as const

const example = '<AppDetailCard :app="app" />'
</script>
