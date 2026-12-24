<!-- projects/misebox/misebox-app/app/pages/menus/[id].vue -->
<template>
  <UContainer class="py-8">
    <KitchenMenuStudio :menu-id="id" />
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ id: string }>()
</script>
