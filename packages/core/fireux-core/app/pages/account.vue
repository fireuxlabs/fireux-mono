<!-- packages/core/fireux-core/app/pages/account.vue -->
<template>
  <UContainer class="account-page">
    <h1>Account</h1>
    <AuthCard />
  </UContainer>
</template>

<style scoped>
.account-page {
  display: grid;
  place-items: center;
  min-block-size: calc(100svh - var(--ui-header-height));
  padding-block: calc(var(--spacing) * 10);
}

/* Keep the page heading available to screen readers. */
h1 {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
