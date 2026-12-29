<!-- projects/fireux/go-qr/app/pages/tools/text/[id].vue -->
<template>
  <UPage ref="toolRoot">
    <GoQrProviderToolsText v-if="toolConfig" :tool="toolConfig" />
    <GoQrProviderToolsComingSoon v-else name="Text" />
  </UPage>
</template>

<script setup lang="ts">
import { useAsyncData } from 'nuxt/app'

import { computed, ref } from 'vue'

import { useToolProviderHeight } from 'fireux-core/runtime/composables/fireux/tool-provider/useToolProviderHeight'

type TextToolConfig = {
  copy: {
    title: string
    description: string
  }
  content: {
    message: string
  }
}

const toolRoot = ref<HTMLElement | null>(null)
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

useToolProviderHeight({
  provider: 'go-qr',
  root: toolRoot,
  tool: 'text',
})
</script>
