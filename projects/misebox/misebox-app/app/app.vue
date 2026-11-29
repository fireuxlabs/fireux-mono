<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
const { firebaseAuth } = useRuntimeConfig().public

provideAuth(firebaseAuth, 'misebox-auth')
</script>
