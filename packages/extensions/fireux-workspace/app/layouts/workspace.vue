<template>
  <UDashboardGroup :persistent="false">
    <UDashboardPanel>
      <template #header>
        <UDashboardNavbar :as="{ root: 'header', title: 'h1' }" :title="title" :toggle="false">
          <template #right>
            <nav aria-label="Workspace navigation">
              <slot name="actions">
                <UButton :to="collectionTo" :label="collectionLabel" color="neutral" variant="outline" />
              </slot>
            </nav>
          </template>
        </UDashboardNavbar>
        <UDashboardToolbar v-if="links?.length">
          <UNavigationMenu :items="links" aria-label="Workspace sections" />
        </UDashboardToolbar>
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
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{
  title: string
  collectionTo: string
  collectionLabel: string
  links?: NavigationMenuItem[]
}>()
</script>
