<!-- packages/core/fireux-core/entities/App/components/Attribution.vue -->
<template>
  <ULink v-if="parentBrand" :to="parentBrand.href" :aria-label="`Powered by ${parentBrand.name}`">
    <span>Powered by</span>
    <AppWordmark :brand="parentBrand" />
  </ULink>
</template>

<script setup lang="ts">
const { parentBrand } = useAppConfig() as {
  parentBrand?: { name: string; href: string; lightWordmark: string; darkWordmark: string }
}
</script>
