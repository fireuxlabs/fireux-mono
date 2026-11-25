<template>
  <UContainer>
    <UPageHeader title="Misebox" description="App identity and discovery" />
    <MiseboxAuth />
    <AppDetail />
    <EcosystemDetail />
    <AppCollection />
    <ClientOnly v-if="DevAppJsonInspection">
      <DevAppJsonInspection />
    </ClientOnly>
  </UContainer>
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

const DevAppJsonInspection = import.meta.dev
  ? defineAsyncComponent(() => import('../dev/AppJsonInspection.vue'))
  : undefined
</script>
