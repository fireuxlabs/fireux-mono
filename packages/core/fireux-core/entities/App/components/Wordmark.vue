<!-- packages/core/fireux-core/entities/App/components/Wordmark.vue -->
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
const props = defineProps<{
  brand?: { name: string; lightWordmark: string; darkWordmark: string }
}>()
const { app } = useAppConfig() as { app?: { name?: string } }
const colorMode = useColorMode()
const failedWordmark = ref<string>()

const name = computed(() => props.brand?.name ?? app?.name ?? 'Home')
const wordmark = computed(() => {
  if (colorMode.unknown) return undefined
  return colorMode.value === 'dark'
    ? props.brand?.darkWordmark ?? '/img/app/wordmark-dark.png'
    : props.brand?.lightWordmark ?? '/img/app/wordmark-light.png'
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
