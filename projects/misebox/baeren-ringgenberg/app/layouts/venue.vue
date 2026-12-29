<!-- projects/misebox/baeren-ringgenberg/app/layouts/venue.vue -->
<template>
  <div class="venue">
    <UHeader title="Hotel Bären Ringgenberg" to="/" />
    <UMain><UContainer><slot /></UContainer></UMain>
    <BaerenNav />
  </div>
</template>

<style scoped>
.venue { padding-block-end: calc(var(--spacing) * 26 + env(safe-area-inset-bottom)); }
</style>
