<!-- projects/fireux/go-qr/app/layouts/landing.vue -->
<template>
  <div>
    <UHeader title="Go QR">
      <template #title><AppWordmark /></template>
      <template #right>
        <UButton to="/solutions" variant="link" color="neutral">Solutions</UButton>
        <UButton to="/help" variant="link" color="neutral">Help</UButton>
      </template>
    </UHeader>
    <UMain>
      <UContainer><slot /></UContainer>
    </UMain>
  </div>
</template>
