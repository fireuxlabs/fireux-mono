<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/index.vue -->
<template>
  <KitchenDetail :key="accountId" :id="id" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default', key: route => route.path })

const accountId = useAuth()?.accountId
const param = useRoute().params.id
const id = typeof param === 'string' ? param : undefined
</script>
