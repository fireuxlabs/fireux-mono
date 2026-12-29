<!-- projects/werkbox/werkbox-app/app/layouts/landing.vue -->
<template>
  <div>
    <UHeader title="Werkbox">
      <template #title><AppWordmark /></template>
      <template #right>
        <UButton to="/categories/cleaning" variant="link" color="neutral">Cleaning</UButton>
        <UButton to="/pricing" variant="link" color="neutral">Pricing</UButton>
      </template>
    </UHeader>
    <UMain>
      <UContainer><slot /></UContainer>
    </UMain>
  </div>
</template>
