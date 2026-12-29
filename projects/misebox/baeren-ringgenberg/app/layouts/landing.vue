<!-- projects/misebox/baeren-ringgenberg/app/layouts/landing.vue -->
<template>
  <div class="baeren-default-layout">
    <NuxtLink to="/" class="hotel-link">Hotel Bären Ringgenberg</NuxtLink>

    <section
      class="baeren-default-layout__body"
      aria-label="Hotel Bären Ringgenberg"
    >
      <UMain><slot /></UMain>
    </section>

    <BaerenNav />
  </div>
</template>

<style scoped>
.baeren-default-layout {
  position: relative;
  isolation: isolate;
  min-height: 100svh;
  background: var(--baeren-forest);
}

.baeren-default-layout__body {
  min-height: 100svh;
}

.hotel-link {
  position: absolute;
  inset: 1rem auto auto 1rem;
  z-index: 2;
  color: var(--baeren-canvas);
  font-weight: 700;
}
</style>
