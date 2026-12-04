<!-- packages/core/fireux-core/app/App/components/Wordmark.vue -->
<template>
  <img
    v-if="wordmark && wordmark !== failedWordmark"
    :key="wordmark"
    :src="wordmark"
    :alt="name"
    class="app-wordmark"
    @error="failedWordmark = wordmark"
  >
  <span v-else>{{ name }}</span>
</template>

<script setup lang="ts">
const { fallbackName } = defineProps<{ fallbackName?: string }>()
const { data: app } = useAppDetail()
const colorMode = useColorMode()
const failedWordmark = ref<string>()

const name = computed(() => app.value?.name ?? fallbackName ?? 'Home')
const wordmark = computed(() => {
  if (colorMode.unknown) return undefined
  const media = app.value?.media
  const light = media?.wordmark_light_url
  const dark = media?.wordmark_dark_url
  return colorMode.value === 'dark' ? dark ?? light : light ?? dark
})
</script>

<style scoped>
.app-wordmark {
  display: block;
  block-size: calc(var(--spacing) * 8);
  inline-size: auto;
  max-inline-size: 100%;
  object-fit: contain;
}
</style>
