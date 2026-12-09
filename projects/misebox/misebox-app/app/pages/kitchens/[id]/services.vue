<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/services.vue -->
<template>
  <KitchenServiceCollection :id="id" :menus-path="menusPath" />
</template>

<script setup lang="ts">
const param = useRoute().params.id
const id = typeof param === 'string' ? param : undefined
const menusPath = useRoute().path.replace(/\/services\/?$/, '/menus')
</script>
