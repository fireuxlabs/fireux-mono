<!-- projects/misebox/la-tap-berne/app/pages/menu.vue -->
<template>
  <LaTapBernePage>
    <LaTapBerneHero title="Menu" subtitle="La Tap Berne">
      <LaTapBerneMenuAccess />
    </LaTapBerneHero>
  </LaTapBernePage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing', alias: ['/menus', '/menus/food'] })
useSeoMeta({ title: 'Menu | La Tap Berne' })
</script>
