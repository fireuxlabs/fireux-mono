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
        Pass an App display object with its document ID, name and links array.
        Tagline, description, role, status, logo and cover are optional.
        The caller acquires the record and prepares display values and links.
      </p>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import AppDetailCard, { type AppDetailDisplay } from 'fireux-core/runtime/app/components/Detail/Card.vue'

definePageMeta({ layout: 'docs', title: 'App detail card' })

const app: AppDetailDisplay = {
  id: 'example-app',
  name: 'Example App',
  tagline: 'A FireUX App profile',
  description: 'This card renders a local documentation fixture.',
  role: 'standalone',
  status: 'active',
  links: [],
}

const example = [
  "import AppDetailCard from 'fireux-core/runtime/app/components/Detail/Card.vue'",
  '',
  '<AppDetailCard :app="app" />',
].join('\n')
</script>
