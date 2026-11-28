<template>
  <UPageCard>
    <template #title><h1>{{ app.name }}</h1></template>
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

const { app } = defineProps<{
  app: {
    id: string
    name: string
    tagline?: string
    description?: string
    role?: string
    status?: string
    media?: { logo_url?: string; cover_url?: string }
    social_links?: Partial<Record<keyof typeof socialLabels, string>>
  }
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
}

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
