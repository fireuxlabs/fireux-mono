<template>
  <UCard class="section">
    <template #header>
      <div class="section__header">
        <div class="section__copy">
          <h3>Surfaces</h3>
          <p>Card surfaces derived from the app model.</p>
        </div>
      </div>
    </template>

    <div v-if="app" class="section__item">
      <div>
        <div>
          <UBadge size="xs" variant="soft" color="neutral">Cell</UBadge>
        </div>
        <AppCardsCell :app="app" :to="to" :link="Boolean(to)" />
      </div>

      <div>
        <div>
          <UBadge size="xs" variant="soft" color="neutral">Preview</UBadge>
        </div>
        <AppCardsPreview
          :id="app.id"
          :short-name="app.short_name"
          :thumbnail-url="thumbnailUrl"
          :name="app.name"
          :ecosystem-id="app.ecosystem_id"
          :tagline="app.tagline"
          :badges="[app.role, app.ecosystem_id]"
        />
      </div>
    </div>

    <p v-else class="section__empty">No app card available.</p>
  </UCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { resolveAppMediaForView } from '../../../media/utils'
import type { App } from '../../../models/model'

const props = defineProps<{
  app: Pick<App, 'id' | 'name' | 'media' | 'role' | 'ecosystem_id' | 'tagline' | 'short_name'> | null
}>()

const to = computed(() => props.app ? `/apps/${encodeURIComponent(props.app.id)}` : undefined)
const thumbnailUrl = computed(() => resolveAppMediaForView(props.app?.media, { owningAppBundle: false }).thumbnailUrl)
</script>
