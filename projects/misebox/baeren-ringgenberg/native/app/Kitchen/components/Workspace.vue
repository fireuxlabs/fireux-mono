<!-- projects/misebox/baeren-ringgenberg/native/app/Kitchen/components/Workspace.vue -->
<template>
  <NuxtLayout :entity="kitchen">
    <slot />
  </NuxtLayout>
</template>

<script setup lang="ts">
const id = useRouter().currentRoute.value.params.id
const { kitchen: { data: kitchen } } = useKitchenWorkspace(typeof id === 'string' ? id : undefined)
</script>
