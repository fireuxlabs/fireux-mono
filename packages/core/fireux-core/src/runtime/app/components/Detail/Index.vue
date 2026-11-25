<template>
  <article data-app-projection="detail" :data-app-id="app.id">
    <UButton
      to="/apps"
      icon="i-lucide-arrow-left"
      variant="link"
      color="neutral"
      >All apps</UButton
    >
    <div>
      <img v-if="media.coverUrl" :src="media.coverUrl" alt="" />
      <div>
        <div>
          <UAvatar
            :src="media.logoUrl || media.thumbnailUrl || undefined"
            :alt="app.name"
            size="3xl"
          />
          <h1>
            {{ app.name }}
          </h1>
        </div>
        <p v-if="app.tagline">
          {{ app.tagline }}
        </p>
        <p v-if="app.description">
          {{ app.description }}
        </p>
        <UButton
          v-if="entry"
          :to="entry"
          :external="!isCurrentApp"
          :icon="
            isCurrentApp ? 'i-lucide-arrow-right' : 'i-lucide-external-link'
          "
          trailing
          size="lg"
          >Open {{ app.name }}</UButton
        >
        <p v-else>This app hasn’t added a public address yet.</p>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useSeo } from '../../../composables/fireux/seo/useSeo'
import { resolveAppMediaForView } from '../../media/utils'
import { useFireUXConfig } from '../../composables/config/FireUXConfig'
import type { App } from '../../models/model'

const props = defineProps<{ app: App }>()
const config = useFireUXConfig()
const media = computed(() => resolveAppMediaForView(props.app.media, { owningAppBundle: false }))
const isCurrentApp = computed(() => props.app.id === config.appId)
const entry = computed(() => {
  if (isCurrentApp.value) return config.homePath || '/'
  try {
    const url = new URL(props.app.social_links?.website || '')
    return ['https:', 'http:'].includes(url.protocol) ? url.href : undefined
  } catch {
    return undefined
  }
})

useSeo({
  title: computed(() => props.app.name || props.app.id || 'App'),
  description: computed(
    () => props.app.description || 'Published app profile.'
  ),
  path: computed(() => `/apps/${encodeURIComponent(props.app.id)}`),
  image: computed(
    () =>
      props.app.media?.cover_url || props.app.media?.thumbnail_url || undefined
  ),
})
</script>
