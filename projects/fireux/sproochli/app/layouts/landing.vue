<!-- projects/fireux/sproochli/app/layouts/landing.vue -->
<template>
  <div>
    <UHeader title="Sproochli">
      <template #title><AppWordmark /></template>
      <template #right>
        <UButton to="/about" variant="link" color="neutral">About</UButton>
        <UButton to="/pricing" variant="link" color="neutral">Pricing</UButton>
      </template>
    </UHeader>
    <UMain>
      <UContainer><slot /></UContainer>
    </UMain>
  </div>
</template>
