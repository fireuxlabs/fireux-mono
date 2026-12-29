<!-- projects/fireux/go-qr/app/pages/solutions/text.vue -->
<template>
  <UPage>
    <UPageHeader title="Text" description="Anyone who scans the code can read this message." />
    <UPageBody>
      <UFormField label="Message">
        <UTextarea v-model="message" :maxlength="300" autoresize />
      </UFormField>
      <UAlert v-if="failed" color="error" title="Try a shorter message." />
      <div v-if="image">
        <img :src="image" alt="QR code for the entered message" />
        <UButton :href="image" external download="go-qr-text.png">Download QR</UButton>
      </div>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { toDataURL } from 'qrcode'

definePageMeta({ layout: 'landing' })
useSeoMeta({ title: 'Text · Go QR' })
const message = ref('')
const image = ref('')
const failed = ref(false)
watch(message, async (value, _, onCleanup) => {
  let current = true
  onCleanup(() => { current = false })
  image.value = ''
  failed.value = false
  if (!value.trim()) return
  try {
    const result = await toDataURL(value, { width: 512 })
    if (current) image.value = result
  } catch {
    if (current) failed.value = true
  }
})
</script>
