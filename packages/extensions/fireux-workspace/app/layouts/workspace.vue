<template>
  <UDashboardGroup unit="rem" :persistent="false">
    <UDashboardSidebar :min-size="12" :default-size="14">
      <template #header>
        <ULink to="/" :aria-label="`${appName ?? title} home`">
          {{ appName ?? title }}
        </ULink>
      </template>

      <UNavigationMenu
        v-if="links?.length"
        :items="links"
        orientation="vertical"
        aria-label="Workspace sections"
      />

      <template v-if="accountTo" #footer>
        <UButton :to="accountTo" label="Account" color="neutral" variant="ghost" icon="i-lucide-user-round" />
      </template>
    </UDashboardSidebar>
    <UDashboardPanel>
      <template #header>
        <UDashboardNavbar :as="{ root: 'header', title: 'h1' }" :title="title">
          <template #right>
            <nav aria-label="Workspace navigation">
              <slot name="actions">
                <UButton :to="collectionTo" :label="collectionLabel" color="neutral" variant="outline" />
              </slot>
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
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{
  title: string
  appName?: string
  accountTo?: string
  collectionTo: string
  collectionLabel: string
  links?: NavigationMenuItem[]
}>()
</script>
