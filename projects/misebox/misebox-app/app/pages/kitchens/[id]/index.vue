<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/index.vue -->
<template>
  <KitchenDetail :key="uid" :id="id" />
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path })

const { uid } = useAuth()
const param = useRoute().params.id
const id = typeof param === 'string' ? param : undefined
</script>
