<!-- projects/misebox/misebox-app/app/pages/workspace.vue -->
<template>
  <section>
    <h1>Available Kitchens</h1>
    <template v-if="kitchens">
      <ul v-if="kitchens.length">
        <li v-for="entry in kitchens" :key="entry.id">
          {{ entry.name }} · <code>{{ entry.id }}</code>
        </li>
      </ul>
      <p v-else>No Kitchens are available.</p>
      <pre>{{ kitchens }}</pre>
    </template>
    <p v-else-if="kitchenError">Could not load Kitchens.</p>
    <p v-else-if="firebaseUser" role="status">Loading Kitchens…</p>
  </section>
</template>

<script setup lang="ts">
const { auth, kitchen } = useKitchenWorkspace()
const firebaseUser = auth?.user
const { data: kitchens, error: kitchenError } = kitchen

definePageMeta({
  alias: '/',
  layout: 'workspace',
})
</script>
