<!-- projects/fireux/go-qr/app/pages/tools/url/[id].vue -->
<template>
  <UPage ref="toolRoot">
    <GoQrProviderToolsUrl v-if="toolConfig" :tool="toolConfig" />
    <GoQrProviderToolsComingSoon v-else name="URL" />
  </UPage>
</template>

<script setup lang="ts">
import { useAsyncData } from 'nuxt/app'

import { computed, ref } from 'vue'

import { useToolProviderHeight } from 'fireux-core/runtime/composables/fireux/tool-provider/useToolProviderHeight'

type UrlToolConfig = {
  copy: {
    title: string
    description: string
    ctaLabel: string
    downloadLabel: string
    openTargetLabel: string
  }
  url: {
    label: string
    placeholder: string
    initialValue: string
    autoGenerate: boolean
    invalidMessage: string
  }
  qr: {
    centreLabel: string
  }
  presentation: {
    qrOnly: boolean
  }
}

const toolRoot = ref<HTMLElement | null>(null)
const { id } = defineProps<{ id: string }>()
const toolRead = useAsyncData<{ config: UrlToolConfig } | null>(
  `go-qr-url:${id}`,
  async (_nuxtApp, { signal }) => {
    const fetchRead = $fetch.create({ signal, cache: 'no-store' })
    return id
      ? fetchRead(`/api/tools/url/${encodeURIComponent(id)}`)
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
  tool: 'url',
})
</script>
