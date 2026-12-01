<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
const { firebaseAuth } = useRuntimeConfig().public

const session = provideAuth(firebaseAuth, 'misebox-auth')
const selection = useKitchenSelection()

if (import.meta.client) {
  watch([session.ready, () => session.user.value?.uid], ([ready, uid]) => {
    if (ready) selection.value = restoreKitchenSelection(uid)
  }, { immediate: true, flush: 'sync' })
  watch(selection, persistKitchenSelection, { flush: 'sync' })
}
</script>
