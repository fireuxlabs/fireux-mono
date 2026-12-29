<!-- projects/fireux/sproochli/app/pages/tools/menu.vue -->
<template>
  <UPage>
    <UPageHeader title="Menu translations" description="Translation requests are unavailable in this preview." />
    <UPageBody>
      <UPageCard to="/menus" title="Try a bilingual menu" description="Switch between two authored versions." />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing' })
</script>
