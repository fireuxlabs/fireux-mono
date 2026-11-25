<template>
  <FireActionSurface
    :to="link && to ? to : undefined"
    :action="action"
    class="card card--cell"
    @activate="emit('action')"
  >
    <div class="card__media">
      <UAvatar
        :src="thumbnailUrl || undefined"
        :alt="app.name"
        size="md"
      />

      <div class="card__content card__stack">
        <div class="card__header">
          <div>
            <div class="card__title">{{ app.name }}</div>
          </div>

          <div v-if="showBadges && badges.length" class="card__badges">
            <UBadge
              v-for="badge in badges"
              :key="badge"
              variant="soft"
              color="neutral"
              size="xs"
            >
              {{ badge }}
            </UBadge>
          </div>
        </div>

        <div v-if="showTagline && app.tagline" class="card__tagline">
          <span>{{ app.tagline }}</span>
        </div>
      </div>
    </div>
  </FireActionSurface>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { resolveAppMediaForView } from '../../media/utils'
import type { App } from '../../models/model'

defineOptions({ inheritAttrs: false })

type Props = {
  app: Pick<App, 'name' | 'media' | 'role' | 'ecosystem_id' | 'tagline'>
  to?: string
  showBadges?: boolean
  showTagline?: boolean
  link?: boolean
  action?: boolean
}

const emit = defineEmits<{
  (event: 'action'): void
}>()

const props = withDefaults(defineProps<Props>(), {
  to: '',
  showBadges: true,
  showTagline: true,
  link: false,
  action: false,
})
const thumbnailUrl = computed(() => resolveAppMediaForView(props.app.media, { owningAppBundle: false }).thumbnailUrl)
const badges = computed(() => [props.app.role, props.app.ecosystem_id].filter(Boolean))
</script>
