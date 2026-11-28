<template>
  <AppUserDetailCard v-if="data" :membership="data" />
</template>

<script setup lang="ts">
const { data } = useAuthenticatedRead('app-user-detail-source', (options) =>
  $fetch('/api/app-users/me', options)
)
</script>
