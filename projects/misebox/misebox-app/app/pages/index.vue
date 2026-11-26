<template>
  <UContainer>
    <AppDetail>
      <template #heading="{ app }">
        <UPageHeader v-if="app" :title="app.name" description="App identity and discovery" />
        <MiseboxAuth />
      </template>
      <template #default="{ app }">
        <template v-if="app?.ecosystem_id">
          <EcosystemDetail />
          <AppCollection />
        </template>
      </template>
    </AppDetail>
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
