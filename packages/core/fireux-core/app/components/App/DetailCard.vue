<template>
  <UPageCard>
    <template #title><h3>{{ app.name }}</h3></template>
    <template v-if="logoUrl" #leading>
      <UAvatar :src="logoUrl" :alt="app.name" />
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
      <UButton v-for="link in links" :key="link.label" :to="link.to" variant="link">
        {{ link.label }}
      </UButton>
    </template>
    <img v-if="coverUrl" :src="coverUrl" alt="" loading="lazy">
  </UPageCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { App } from '../../../shared/app/models/app.model'

const { app } = defineProps<{
  app: Pick<App, 'id' | 'name'> &
    Partial<Pick<App, 'tagline' | 'description' | 'role' | 'status' | 'media' | 'social_links'>>
}>()

function webUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return
  try {
    const url = new URL(value)
    if ((url.protocol === 'https:' || url.protocol === 'http:') &&
      !url.username && !url.password) return url.href
  } catch {
    return undefined
  }
}

const socialLabels = {
  website: 'Website',
  twitter: 'X',
  github: 'GitHub',
  linkedin: 'LinkedIn',
  instagram: 'Instagram',
  facebook: 'Facebook',
  youtube: 'YouTube',
  email: 'Email',
} satisfies Record<keyof NonNullable<App['social_links']>, string>

const logoUrl = computed(() => webUrl(app.media?.logo_url))
const coverUrl = computed(() => webUrl(app.media?.cover_url))
const links = computed(() =>
  (Object.keys(socialLabels) as (keyof typeof socialLabels)[]).flatMap(key => {
    const value = app.social_links?.[key]
    if (typeof value !== 'string') return []

    if (key === 'email') {
      const email = value.trim().replace(/^mailto:/i, '')
      const to = /^[\w.+-]+@[\w.-]+\.[a-z]+$/i.test(email) ? `mailto:${email}` : undefined
      return to ? [{ label: socialLabels[key], to }] : []
    }

    const to = webUrl(value)
    return to ? [{ label: socialLabels[key], to }] : []
  })
)
</script>
