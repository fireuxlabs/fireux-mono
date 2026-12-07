<!-- projects/fireux/fireux-app/app/pages/workspace.vue -->
<template>
  <div>
    <h1>{{ greeting }}</h1>
    <pre v-if="user">{{ {
      uid: user.uid,
      displayName: user.displayName,
      email: user.email,
      photoURL: user.photoURL,
    } }}</pre>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })

const { greeting, user } = useWorkspace()
</script>
