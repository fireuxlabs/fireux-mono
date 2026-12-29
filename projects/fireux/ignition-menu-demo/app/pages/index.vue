<!-- projects/fireux/ignition-menu-demo/app/pages/index.vue -->
<template>
  <UPage>
    <UPageHeader :title="name" :description="brief.outcome" />
    <UPageBody>
      <UAlert
        title="Choose a demonstration Menu"
        description="Open an existing Menu to inspect its guest presentation."
        color="neutral"
      />
      <UButton to="/menus" label="Browse Menus" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { brief, name } from '../ignition/brief'
useSeoMeta({ title: name, description: brief.outcome })
</script>
