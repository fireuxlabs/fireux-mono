<!-- projects/misebox/la-tap-berne/app/components/LaTapBerne/MiseboxLink.vue -->
<!-- Tenant content-page component: docs/concepts/family-tenant-global.md -->
<template>
  <a
    class="latap-misebox-link"
    href="https://misebox.app"
    target="_blank"
    rel="noopener"
    aria-label="Visit Misebox"
  >
    Misebox
  </a>
</template>

<style scoped>
.latap-misebox-link {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-self: center;
  margin-top: var(--spacing);
  color: var(--latap-page-fg, var(--brand-canvas));
  font-size: 0.7rem;
  font-weight: 850;
  letter-spacing: 0.16em;
  text-decoration: none;
  text-transform: uppercase;
  opacity: 0.9;
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}

.latap-misebox-link:hover {
  opacity: 1;
  transform: translateY(-1px);
}
</style>
