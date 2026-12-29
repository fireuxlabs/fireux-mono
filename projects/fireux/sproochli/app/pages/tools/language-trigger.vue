<!-- projects/fireux/sproochli/app/pages/tools/language-trigger.vue -->
<template>
  <UPage>
    <UPageHeader title="Language picker" description="Choose a language to see the selection in the page address." />
    <UPageBody>
      <SproochliProviderToolsLanguageTrigger
        :selected-language="config.selectedLanguage"
        :default-language="config.defaultLanguage"
        :attached-languages="config.attachedLanguages"
        :cached-languages="config.cachedLanguages"
        :public-languages="config.publicLanguages"
        :on-demand-languages="config.onDemandLanguages"
        :show-group-labels="config.showGroupLabels"
      />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from '#imports'

const route = useRoute()

definePageMeta({
  layout: 'landing',
})

function queryString(key: string, defaultValue: string) {
  const value = route.query[key]
  return typeof value === 'string' && value.trim() ? value.trim() : defaultValue
}

function queryBoolean(key: string, defaultValue: boolean) {
  const value = route.query[key]
  if (value === 'true') return true
  if (value === 'false') return false
  return defaultValue
}

const config = computed(() => ({
  selectedLanguage: queryString(
    'sproochli',
    queryString('selectedLanguage', '')
  ),
  defaultLanguage: queryString('defaultLanguage', 'de'),
  attachedLanguages: queryString('attachedLanguages', 'de, en, fr, it'),
  cachedLanguages: queryString('cachedLanguages', 'bo, ar, he'),
  publicLanguages: queryString('publicLanguages', 'es, pt'),
  onDemandLanguages: queryString('onDemandLanguages', 'nl, pl, tr, zh, ja'),
  showGroupLabels: queryBoolean('showGroupLabels', false),
}))
</script>
