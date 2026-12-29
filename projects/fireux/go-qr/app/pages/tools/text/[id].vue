<!-- projects/fireux/go-qr/app/pages/tools/text/[id].vue -->
<template>
  <UPage>
    <GoQrProviderToolsText v-if="toolConfig" :tool="toolConfig" />
    <GoQrProviderToolsComingSoon v-else name="Text" />
  </UPage>
</template>

<script setup lang="ts">
import { useAsyncData } from 'nuxt/app'

import { computed } from 'vue'

type TextToolConfig = {
  copy: {
    title: string
    description: string
  }
  content: {
    message: string
  }
}

const { id } = defineProps<{ id: string }>()
const toolRead = useAsyncData<{ config: TextToolConfig } | null>(
  `go-qr-text:${id}`,
  async (_nuxtApp, { signal }) => {
    const fetchRead = $fetch.create({ signal, cache: 'no-store' })
    return id
      ? fetchRead(`/api/tools/text/${encodeURIComponent(id)}`)
      : Promise.resolve(null)
  }
)
const toolConfig = computed(() => toolRead.data.value?.config || null)

definePageMeta({
  props: true,
  key: route => route.path,
  layout: false,
})

useGoQrFrameHeight('text')
</script>
