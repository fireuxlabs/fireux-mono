<!-- projects/bringli/bringli-app/app/layouts/landing.vue -->
<template>
  <div>
    <UHeader title="Bringli">
      <template #title><AppWordmark /></template>
      <template #right>
        <UButton to="/learn-more" variant="link" color="neutral">Guide</UButton>
        <UButton to="/pricing" variant="link" color="neutral">Pricing</UButton>
      </template>
    </UHeader>
    <UMain>
      <UContainer><slot /></UContainer>
    </UMain>
  </div>
</template>
