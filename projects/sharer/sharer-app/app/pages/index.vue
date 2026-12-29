<!-- projects/sharer/sharer-app/app/pages/index.vue -->
<template>
  <UPageHero
    headline="Sharer"
    title="Your links, ready to share."
    description="Open your social and contact links on one screen. Show a QR code when someone wants to follow you."
  >
    <template #links>
      <UButton :href="kjordiUrl" size="lg">Try it with Kjordy</UButton>
      <UButton to="/shared" size="lg" variant="outline">Sharer links</UButton>
    </template>
  </UPageHero>
</template>

<script setup lang="ts">
const requestUrl = useRequestURL({
  xForwardedHost: true,
  xForwardedProto: true,
})
const kjordiUrl = ['localhost', '127.0.0.1', '::1'].includes(
  requestUrl.hostname
)
  ? 'http://127.0.0.1:3034'
  : 'https://kjordi.web.app'
</script>
