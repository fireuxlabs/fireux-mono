<!-- packages/ecosystem/fireux-sharer/src/runtime/share-profile/components/PublicLinks.vue -->
<template>
  <div>
    <UAlert
      v-if="error"
      title="Links are unavailable right now."
      color="neutral"
      :actions="[{ label: 'Try again', onClick: () => refresh() }]"
    />
    <UProgress v-else-if="status === 'pending'" aria-label="Loading links" />
    <p v-else-if="!links?.length">No links have been shared yet.</p>
    <ul v-else class="profile-links">
      <li v-for="(link, index) in links" :key="index">
        <UButton
          :href="destination(link)"
          icon="i-lucide-external-link"
          target="_blank"
          rel="noopener noreferrer"
          size="lg"
        >
          {{ link.label }}
        </UButton>
        <UButton
          icon="i-lucide-qr-code"
          color="neutral"
          variant="outline"
          :aria-label="`Show ${link.label} QR code`"
          @click="showCode(link)"
        />
      </li>
    </ul>

    <UModal v-model:open="open" :title="title">
      <template #body>
        <img v-if="image" :src="image" :alt="title" class="share-code">
        <p v-else>QR code unavailable. Use the direct link instead.</p>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import { urlQr } from 'fireux-go-qr/runtime/utils/url-qr'
import type { ShareProfileLink } from '../models/share-profile.model'

if (import.meta.server) useResponseHeader('Cache-Control').value = 'private, no-store'
const { data: links, error, status, refresh } = await useFetch<ShareProfileLink[]>('/api/share-profile')
const open = ref(false)
const title = ref('')
const image = ref('')

function destination(link: ShareProfileLink) {
  return link.id === 'email' ? `mailto:${link.url}` : link.url
}

function showCode(link: ShareProfileLink) {
  title.value = `${link.label} QR code`
  try {
    image.value = urlQr(destination(link))
  } catch {
    image.value = ''
  }
  open.value = true
}
</script>

<style scoped>
.profile-links {
  display: grid;
  gap: calc(var(--spacing) * 3);
  margin: auto;
  max-width: 24rem;
}
.profile-links li {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: calc(var(--spacing) * 2);
}
.share-code {
  width: 100%;
  aspect-ratio: 1;
}
</style>
