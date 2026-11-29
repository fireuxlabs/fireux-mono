<template>
  <UContainer class="workspace-collection">
    <UPageHeader title="Kitchens" />
    <nav aria-label="Account">
      <UButton to="/" label="Account" color="neutral" variant="outline" />
    </nav>
    <KitchenCollection :creation-enabled="false" />
  </UContainer>
</template>

<style scoped>
.workspace-collection {
  display: grid;
  gap: calc(var(--spacing) * 5);
  padding-block-end: calc(var(--spacing) * 10);
}
</style>
