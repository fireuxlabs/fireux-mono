<!-- projects/misebox/misebox-app/app/pages/workspace/index.vue -->
<template>
  <UAlert v-if="authError" color="error" role="alert" title="Could not start your Workspace session." />
  <KitchenWorkspaceDetail v-else />
</template>

<script setup lang="ts">
definePageMeta({ alias: '/' })

const { signInAnonymously } = useAuth()
const authError = ref(false)

onMounted(async () => {
  try {
    await signInAnonymously()
  } catch {
    authError.value = true
  }
})
</script>
