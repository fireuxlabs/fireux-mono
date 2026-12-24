<!-- projects/misebox/misebox-app/app/pages/menus/index.vue -->
<template>
  <UContainer class="space-y-8 pb-12">
    <MenuStudioContent />
    <ClientOnly>
      <KitchenMenuCollection :destination="studioLink" />
    </ClientOnly>
    <MenuStudioDiscover />
  </UContainer>
</template>

<script setup lang="ts">
useHead({ title: 'Menu Studio · Misebox' })
</script>
