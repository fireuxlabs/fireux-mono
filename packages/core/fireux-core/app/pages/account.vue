<!-- packages/core/fireux-core/app/pages/account.vue -->
<template>
  <UContainer>
    <UPage>
      <UPageHeader title="Account" />
      <UPageBody>
        <DevOnly>
          <AccountInspection />
          <template #fallback><Auth /></template>
        </DevOnly>
      </UPageBody>
    </UPage>
  </UContainer>
</template>
