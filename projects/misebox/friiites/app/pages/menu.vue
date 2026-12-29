<!-- projects/misebox/friiites/app/pages/menu.vue -->
<template>
  <NuxtLink to="/#menu">Friiites menu</NuxtLink>
</template>

<script setup lang="ts">
definePageMeta({ alias: ['/menus'], layout: 'landing' })
await navigateTo('/#menu', { replace: true })
</script>
