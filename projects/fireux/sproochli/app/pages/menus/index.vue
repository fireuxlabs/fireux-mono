<!-- projects/fireux/sproochli/app/pages/menus/index.vue -->
<template>
  <UPage>
    <UPageHeader title="A menu in two languages" description="Choose English or Swiss German to read the same invitation." />
    <UPageBody>
      <SproochliProviderToolsLanguageTrigger
        :selected-language="language"
        default-language="en"
        attached-languages="en, gsw"
        cached-languages=""
        public-languages=""
        on-demand-languages=""
      />
      <UCard>
        <h2 :lang="language">{{ language === 'gsw' ? 'Chum cho esse' : 'Come and eat' }}</h2>
      </UCard>
      <p>Both versions are supplied by the author. This example makes no translation request.</p>
      <div><UButton to="/get-started">How it works</UButton></div>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing' })
useSeoMeta({ title: 'Two languages · Sproochli' })
const route = useRoute()
const language = computed(() => route.query.sproochli === 'gsw' ? 'gsw' : 'en')
</script>
