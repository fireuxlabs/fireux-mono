<!-- packages/core/fireux-core/app/components/Layouts/Default.vue -->
<template>
  <div>
    <UHeader>
      <template #left>
        <ULink to="/">
          <AppWordmark />
        </ULink>
      </template>
    </UHeader>
    <UMain>
      <slot />
    </UMain>
    <UFooter />
  </div>
</template>
