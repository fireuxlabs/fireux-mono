<!-- packages/core/fireux-core/entities/User/components/Collection.vue -->
<template>
  <UPageGrid>
    <UserCell
      v-for="user in users"
      :key="user.id"
      :user="user"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: users } = await useUser().read()
</script>
