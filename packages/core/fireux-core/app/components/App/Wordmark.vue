<!-- packages/core/fireux-core/app/components/App/Wordmark.vue -->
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
const { app } = useAppConfig() as { app?: { name?: string } }
const colorMode = useColorMode()
const mounted = ref(false)
const failedWordmark = ref<string>()

onMounted(() => { mounted.value = true })

const name = computed(() => app?.name ?? 'Home')
const wordmark = computed(() => {
  if (!mounted.value || colorMode.unknown) return undefined
  return colorMode.value === 'dark'
    ? '/img/app/wordmark-dark.png'
    : '/img/app/wordmark-light.png'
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
