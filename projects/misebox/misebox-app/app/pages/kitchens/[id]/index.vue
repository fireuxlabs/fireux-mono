<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/index.vue -->
<template>
  <UProgress v-if="!auth.ready.value || (auth.uid.value && !appUserDetail.data.value && !error)" />
  <KitchenDetail v-else-if="id !== kitchenId" :id="id" />
  <KitchenCard v-else-if="kitchen" :kitchen="kitchen" />
  <UAlert v-else-if="error" color="error" title="Could not load the Kitchen." />
  <UProgress v-else />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace', key: route => route.path })
const { auth, appUserDetail, kitchenId, kitchenDetail: { data: kitchen }, error } = useKitchenWorkspace()
const param = useRoute().params.id
const id = typeof param === 'string' ? param : undefined
</script>
