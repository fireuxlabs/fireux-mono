<template>
  <UserDetailCard v-if="data" :user="data" />
</template>

<script setup lang="ts">
const { data } = useAuthenticatedRead('user-detail-source', (options) =>
  $fetch('/api/users/me', options)
)
</script>
