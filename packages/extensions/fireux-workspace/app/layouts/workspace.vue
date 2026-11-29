<template>
  <UDashboardGroup :persistent="false">
    <UDashboardPanel>
      <template #header>
        <UDashboardNavbar :as="{ root: 'header', title: 'h1' }" :title="title" :toggle="false">
          <template #right>
            <nav aria-label="Workspace navigation">
              <UButton :to="collectionTo" :label="collectionLabel" color="neutral" variant="outline" />
            </nav>
          </template>
        </UDashboardNavbar>
      </template>
      <template #body>
        <main>
          <UContainer>
            <slot />
          </UContainer>
        </main>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  collectionTo: string
  collectionLabel: string
}>()
</script>
