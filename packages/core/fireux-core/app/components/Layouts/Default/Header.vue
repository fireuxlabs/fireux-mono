<!-- packages/core/fireux-core/app/components/Layouts/Default/Header.vue -->
<template>
  <UHeader :toggle="false">
    <template #left>
      <ULink to="/">
        <AppWordmark />
      </ULink>
    </template>
    <template #right>
      <UserPill />
    </template>
  </UHeader>
</template>
