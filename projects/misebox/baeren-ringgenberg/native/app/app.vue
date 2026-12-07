<!-- projects/misebox/baeren-ringgenberg/native/app/app.vue -->
<template>
  <UApp>
    <NuxtLayout :key="experienceKey">
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
const session = useAuth()
const route = useRouter().currentRoute
const experienceKey = computed(() => {
  const { meta, params } = route.value
  const id = meta.layout === 'workspace' && typeof params.id === 'string' ? params.id : undefined
  return JSON.stringify([session?.accountId.value, id])
})
</script>
