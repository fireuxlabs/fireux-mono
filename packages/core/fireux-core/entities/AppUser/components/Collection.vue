<!-- packages/core/fireux-core/entities/AppUser/components/Collection.vue -->
<template>
  <UPageGrid>
    <AppUserCell
      v-for="appUser in appUsers"
      :key="appUser.id"
      :app-user="appUser"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: appUsers } = await useAppUser().read()
</script>
