<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Import.vue -->
<template>
  <div class="workspace-form">
    <template v-if="progress">
      <p role="status">{{ progress }}</p>
      <UProgress :aria-label="progress" />
    </template>
    <template v-else-if="proposal">
      <template v-if="proposal.checks.length">
        <p>Check these details against the original before importing.</p>
        <ul class="list-disc ps-5 wrap-anywhere">
          <li v-for="(check, index) in proposal.checks" :key="index">{{ check }}</li>
        </ul>
      </template>
      <UButton :label="failure ? 'Retry save' : 'Confirm and import'" block @click="upload" />
      <UButton label="Back to files" color="neutral" variant="outline" block @click="proposal = undefined" />
    </template>
    <template v-else>
      <UFileUpload v-model="files" multiple layout="list" :file-image="false"
        accept=".pdf,application/pdf,image/jpeg,image/png,image/webp" label="Choose PDFs or photos"
        description="Up to 8 pages in order · 12 MB per file" @reject="rejected" />
      <UFileUpload v-slot="{ open }" accept="image/*" capture="environment" :dropzone="false"
        :preview="false" reset @update:model-value="file => file && (files = [...files, file])">
        <UButton class="camera" label="Take photo" icon="i-lucide-camera" color="neutral" variant="outline" block @click="open()" />
      </UFileUpload>
      <UButton v-if="files.length" label="Import Menu" block @click="upload" />
    </template>
    <UAlert v-if="failure" color="error" :title="failure" />
  </div>
</template>

<script setup lang="ts">
import { MenuReadError, type MenuImport } from '../shared/import'

const props = defineProps<{
  currency: string
  submit: (draft: MenuImport) => Promise<{ id: string; existing?: boolean } | undefined>
}>()
const emit = defineEmits<{ imported: [menu: { id: string; existing?: boolean }] }>()
const files = ref<File[]>([])
const proposal = shallowRef<{ draft: MenuImport; checks: string[] }>()
const progress = ref('')
const failure = ref('')
const controller = new AbortController()
onScopeDispose(() => controller.abort())
watch([files, proposal], () => { failure.value = '' }, { flush: 'sync' })

async function rejected() {
  // UFileUpload emits rejected files before appending the accepted part of a drop.
  const previous = files.value
  await nextTick()
  files.value = previous
  failure.value = 'No files from that drop were added. Choose PDFs, JPEG, PNG or WebP images.'
}

async function upload() {
  if (progress.value) return
  const { signal } = controller
  failure.value = ''
  try {
    if (!proposal.value) {
      progress.value = 'Reading Menu…'
      const { readMenuFiles } = await import('../client/document')
      const result = await readMenuFiles(files.value, props.currency, signal)
      if (signal.aborted) return
      proposal.value = result
      if (result.checks.length) return
    }
    progress.value = 'Saving Menu…'
    const menu = await props.submit(proposal.value.draft)
    if (signal.aborted) return
    if (menu) emit('imported', menu)
    else failure.value = 'Menus are unavailable. Reopen the upload and try again.'
  } catch (error) {
    const response = error as { statusCode?: number; data?: { statusMessage?: string; data?: { item?: string } } }
    const item = response.data?.data?.item
    if (item) failure.value = `Check “${item}” in Items. Resolve duplicate names or missing descriptions before retrying.`
    else if (error instanceof MenuReadError) failure.value = error.message
    else if (response.statusCode === 400 || response.statusCode === 409) failure.value = response.data?.statusMessage || 'Check the Menu and try again.'
    else failure.value = 'Import failed. Check your connection and try again.'
  } finally {
    progress.value = ''
  }
}
</script>

<style scoped>
@media not (any-pointer: coarse) {
  .camera { display: none; }
}
</style>
