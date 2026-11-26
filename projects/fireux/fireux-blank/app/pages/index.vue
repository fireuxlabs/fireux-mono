<template>
  <UContainer>
    <AppDetail>
      <template #heading="{ app }">
        <UPageHeader v-if="app" :title="app.name" description="App identity and discovery" />
      </template>
      <template #default="{ app }">
        <AppCollection v-if="app?.ecosystem_id" />
      </template>
    </AppDetail>
  </UContainer>
</template>
