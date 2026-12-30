<!-- projects/misebox/misebox-app/app/pages/menus/index.vue -->
<template>
  <UContainer class="space-y-8 pb-12">
    <MenuStudioContent />
    <ClientOnly>
      <KitchenMenuCollection v-if="entityId" :kitchen-id="entityId" />
    </ClientOnly>
    <MenuStudioDiscover />
  </UContainer>
</template>

<script setup lang="ts">
const { entityId } = useWorkspace()
useHead({ title: 'Menu Studio · Misebox' })
</script>
