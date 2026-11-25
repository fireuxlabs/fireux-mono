<template>
  <UPageCard :as="{ title: 'h3' }" :title="app.name">
    <template v-if="app.logoUrl" #leading>
      <UAvatar :src="app.logoUrl" :alt="app.name" />
    </template>
    <template #description>
      <p v-if="app.tagline">{{ app.tagline }}</p>
      <p v-if="app.description">{{ app.description }}</p>
      <p>{{ app.id }}</p>
    </template>
    <template #footer>
      <UBadge v-if="app.role" color="neutral">{{ app.role }}</UBadge>
      <UBadge v-if="app.status" :color="app.status === 'active' ? 'success' : 'neutral'">
        {{ app.status }}
      </UBadge>
      <UButton v-for="link in app.links" :key="link.label" :to="link.to" variant="link">
        {{ link.label }}
      </UButton>
    </template>
    <img v-if="app.coverUrl" :src="app.coverUrl" alt="" loading="lazy">
  </UPageCard>
</template>

<script lang="ts">
import type { App } from '../../models/model'

export type AppDetailDisplay = Pick<App, 'id' | 'name' | 'tagline' | 'description'> &
  Partial<Pick<App, 'role' | 'status'>> & {
    logoUrl?: string
    coverUrl?: string
    links: { label: string; to: string }[]
  }
</script>

<script setup lang="ts">
defineProps<{ app: AppDetailDisplay }>()
</script>
