<!-- projects/misebox/baeren-ringgenberg/native/app/app.vue -->
<template>
  <UApp>
    <NuxtLayout :key="workspaceKey">
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
const { firebaseAuth } = useRuntimeConfig().public

provideAuth(firebaseAuth, 'baeren-auth')

const route = useRouter().currentRoute
const workspaceKey = computed(() => {
  const { meta, params } = route.value
  if (meta.layout === 'workspace' && typeof params.id === 'string') return params.id
})
</script>
