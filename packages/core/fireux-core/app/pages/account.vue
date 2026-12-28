<!-- packages/core/fireux-core/app/pages/account.vue -->
<template>
  <UContainer>
    <UPage>
      <UPageHeader title="Account" />
      <UPageBody>
        <Auth />
        <DevOnly>
          <AccountInspection />
        </DevOnly>
      </UPageBody>
    </UPage>
  </UContainer>
</template>
