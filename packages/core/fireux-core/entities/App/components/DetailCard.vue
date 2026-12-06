<!-- packages/core/fireux-core/entities/App/components/DetailCard.vue -->
<template>
  <UPageHeader
    as="header"
    :title="app.name"
    :description="app.tagline || app.description"
    :links="links"
  >
    <template v-if="logoUrl" #headline>
      <UAvatar :src="logoUrl" alt="" size="2xl" />
    </template>

    <p v-if="app.tagline && app.description" class="app-description">{{ app.description }}</p>
    <img v-if="coverUrl" class="app-cover" :src="coverUrl" alt="" fetchpriority="high">
  </UPageHeader>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const { app } = defineProps<{
  app: {
    name: string
    tagline?: string
    description?: string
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

<style scoped>
.app-description {
  max-inline-size: 65ch;
  margin-block-start: calc(var(--spacing) * 3);
  color: var(--ui-text-toned);
}

.app-cover {
  display: block;
  inline-size: 100%;
  aspect-ratio: 16 / 9;
  max-block-size: 27rem;
  object-fit: cover;
  margin-block-start: calc(var(--spacing) * 5);
  border-radius: var(--ui-radius);
}
</style>
