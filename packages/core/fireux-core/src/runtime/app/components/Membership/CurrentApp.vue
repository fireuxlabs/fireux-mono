<template>
  <section aria-label="Current app">
    <FireState v-if="appPending" entity="app" outcome="pending" />
    <FireState v-else-if="appError" entity="app" outcome="error" />
    <UAlert
      v-else-if="!app"
      title="App not found"
      color="neutral"
      variant="soft"
      role="status"
      aria-live="polite"
    />
    <UPageCard v-else title="Current App" icon="i-lucide-box" variant="subtle">
      <AppCardsCell
        :to="homePath"
        :app="app"
        link
      />
      <dl class="fx-card__detail-grid">
        <div>
          <dt>App ID</dt>
          <dd>
            {{ app.id }}
          </dd>
        </div>
        <div>
          <dt>Ecosystem ID</dt>
          <dd>
            {{ app.ecosystem_id }}
          </dd>
        </div>
      </dl>
    </UPageCard>
  </section>
</template>
<script setup lang="ts">
import { useAppRead } from '../../composables/useAppRead'
import { useFireUXConfig } from '../../composables/config/FireUXConfig'
const { appId, homePath } = useFireUXConfig()
const { app, pending: appPending, error: appError } = useAppRead(appId)
</script>
