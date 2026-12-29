<!-- projects/fireux/go-qr/app/pages/tools/doc/[id].vue -->
<template>
  <UPage ref="toolRoot">
    <GoQrProviderToolsDoc v-if="toolConfig" :tool="toolConfig" />
    <GoQrProviderToolsComingSoon v-else name="Doc" />
  </UPage>
</template>

<script setup lang="ts">
import { useAsyncData } from 'nuxt/app'

import { computed, ref } from 'vue'

import { useToolProviderHeight } from 'fireux-core/runtime/composables/fireux/tool-provider/useToolProviderHeight'

type DocToolConfig = {
  copy: {
    title: string
    description: string
    ctaLabel: string
    loadingLabel: string
    openTargetLabel: string
  }
  upload: {
    fileLabel: string
    accept: string
    hint: string
    multiple: boolean
  }
  slug: {
    label: string
    placeholder: string
    initialValue: string
    takenMessage: string
    locked: boolean
  }
  preview: {
    baseUrl: string
    pathSuffix: string
    message: string
  }
  endpoints: {
    create: string
    availability: string
  }
}

const toolRoot = ref<HTMLElement | null>(null)
const { id } = defineProps<{ id: string }>()
const toolRead = useAsyncData<{ config: DocToolConfig } | null>(
  `go-qr-doc:${id}`,
  async (_nuxtApp, { signal }) => {
    const fetchRead = $fetch.create({ signal, cache: 'no-store' })
    return id
      ? fetchRead(`/api/tools/doc/${encodeURIComponent(id)}`)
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
  tool: 'doc',
})
</script>
