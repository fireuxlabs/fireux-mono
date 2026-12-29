<!-- projects/slap/slap-app/app/layouts/landing.vue -->
<template>
  <div>
    <UHeader title="Slap">
      <template #right>
        <UButton to="/about" variant="link" color="neutral">About</UButton>
        <UButton to="/pricing" variant="link" color="neutral">Pricing</UButton>
        <UButton to="/get-started">Get started</UButton>
      </template>
    </UHeader>
    <UMain><slot /></UMain>
    <FireLayoutsDefaultFooter />
  </div>
</template>

<script setup lang="ts">
import FireLayoutsDefaultFooter from '../components/FireLayoutsDefaultFooter.vue'
</script>
