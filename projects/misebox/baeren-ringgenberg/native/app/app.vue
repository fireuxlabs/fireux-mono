<!-- projects/misebox/baeren-ringgenberg/native/app/app.vue -->
<template>
  <UApp>
    <NuxtLayout :key="auth?.accountId.value">
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
const auth = useAuth()
</script>
