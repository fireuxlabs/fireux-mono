<!-- projects/slap/interlaken-bike-tours/app/layouts/default.vue -->
<template>
  <div>
    <UHeader title="Interlaken Bike Tours">
      <template #title><AppWordmark /></template>
      <template #right>
        <UButton to="/destinations" color="neutral" variant="link">Destinations</UButton>
        <UButton to="/book">Enquire</UButton>
      </template>
    </UHeader>
    <UMain><UContainer><slot /></UContainer></UMain>
  </div>
</template>
