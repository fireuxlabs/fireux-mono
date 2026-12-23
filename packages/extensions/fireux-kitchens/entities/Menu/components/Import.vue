<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Import.vue -->
<template>
  <div class="grid gap-3">
    <template v-if="menuLink">
      <p role="status">Menu ready.</p>
      <UButton label="View Menu" color="neutral" size="xl" block :to="menuLink" />
    </template>
    <p v-else-if="reading" role="status">{{ reading }}</p>
    <template v-else>
      <slot v-if="!pages.length" />
      <KitchenCurrency v-if="kitchen && !currency" orientation="vertical" />
      <template v-else>
        <ol v-if="pages.length" class="grid grid-cols-4 gap-2">
          <li v-for="(page, index) in pages" :key="index" class="relative aspect-square rounded bg-muted">
            <img v-if="page.preview" :src="page.preview" :alt="page.file.name" class="aspect-square w-full rounded object-cover">
            <span v-else class="filename truncate text-xs">{{ page.file.name }}</span>
            <UButton icon="i-lucide-x" color="neutral" class="remove"
              :aria-label="`Remove file ${index + 1}, ${page.file.name}`" @click="remove(index)" />
          </li>
        </ol>
        <input ref="picker" hidden type="file" multiple accept=".pdf,image/jpeg,image/png,image/webp" @change="add">
        <input ref="camera" hidden type="file" accept="image/*" capture="environment" @change="add">
        <template v-if="pages.length < 8">
          <UButton :label="pages.length ? 'Add more files' : 'Upload existing Menu'" icon="i-lucide-upload"
            size="xl" color="neutral" :variant="pages.length ? 'outline' : 'solid'" :disabled="!currency" @click="picker?.click()" />
          <UButton label="Take photo" icon="i-lucide-camera" size="xl" color="neutral" variant="outline"
            class="camera" :disabled="!currency" @click="camera?.click()" />
        </template>
        <p class="text-sm text-muted">PDFs or photos · 8 pages total · 12 MB per file</p>
        <p v-if="failure" role="alert" class="text-sm text-error">{{ failure }}</p>
        <UButton v-if="pages.length" label="Import Menu" size="xl" color="neutral" block
          :loading="status === 'pending'" :disabled="!currency" @click="upload" />
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
import { studioLink } from '../shared/link'
import { matchName, MenuReadError, suggestItems, type MenuImport } from '../shared/import'
import type { MenuCard } from '../shared/menu.model'

const props = defineProps<{
  menus: MenuCard[]
  submit: (fields: MenuImport, refreshItems: () => Promise<unknown>) => Promise<{ id: string } | undefined>
}>()
const emit = defineEmits<{ imported: [] }>()
const { kitchen, items } = useKitchenWorkspace()
const { data: catalogue, status, refresh } = items.collection()
const currency = computed(() => kitchen.value?.identity?.currency)
const picker = useTemplateRef<HTMLInputElement>('picker')
const camera = useTemplateRef<HTMLInputElement>('camera')
const pages = ref<{ file: File; preview: string }[]>([])
const menuLink = ref('')
const reading = ref('')
const failure = ref('')
const controller = new AbortController()
const { signal } = controller
onScopeDispose(() => {
  controller.abort()
  for (const page of pages.value) URL.revokeObjectURL(page.preview)
})

function add(event: Event) {
  const input = event.target as HTMLInputElement
  const files = Array.from(input.files ?? [])
  input.value = ''
  if (pages.value.length + files.length > 8) {
    failure.value = 'Choose up to eight Menu pages.'
    return
  }
  if (files.some(file => !file.size || file.size > 12 * 1024 * 1024)) {
    failure.value = 'Each file must be non-empty and up to 12 MB.'
    return
  }
  if (files.some(file => file.type.startsWith('image/') && !['image/jpeg', 'image/png', 'image/webp'].includes(file.type))) {
    failure.value = 'Choose photos in JPEG, PNG or WebP format.'
    return
  }
  failure.value = ''
  for (const file of files) {
    pages.value.push({ file, preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : '' })
  }
}

function remove(index: number) {
  URL.revokeObjectURL(pages.value[index]!.preview)
  pages.value.splice(index, 1)
  failure.value = ''
}

function destination(label: string) {
  const matches = props.menus.filter(m => matchName(m.name) === label)
  const menu = matches[0]
  return matches.length === 1 && menu && !menu.published && !menu.itemCount ? menu.id : ''
}

async function upload() {
  const files = pages.value.map(page => page.file)
  if (!files.length || reading.value || !currency.value) return
  reading.value = 'Importing Menu…'
  failure.value = ''
  try {
    if (!catalogue.value) await refresh()
    if (signal.aborted) return
    if (!catalogue.value) throw new Error()
    const { readMenuFiles } = await import('../client/document')
    const result = await readMenuFiles(files, signal, index => {
      if (files.length > 1) reading.value = `Reading file ${index} of ${files.length}…`
    })
    reading.value = 'Importing Menu…'
    if (signal.aborted) return
    if (result.currency && result.currency !== currency.value) {
      failure.value = `Import failed. The reader detected ${result.currency}. This Kitchen uses ${currency.value}.`
      return
    }
    suggestItems(result.sections, catalogue.value)
    const name = result.name.trim() || files[0]!.name.replace(/\.[^.]+$/, '')
    const menu = await props.submit({
      name, description: result.description,
      source: result.source, sections: result.sections, currency: currency.value,
      food: destination('food'), drink: destination('drinks'),
    }, refresh)
    if (!menu || signal.aborted) return
    menuLink.value = studioLink({ id: menu.id, name: props.menus.find(m => m.id === menu.id)?.name ?? name }, props.menus)
    emit('imported')
  } catch (error) {
    failure.value = error instanceof MenuReadError ? 'Import failed. ' + error.message : 'Import failed. Please try again.'
  } finally {
    reading.value = ''
  }
}
</script>

<style scoped>
.remove { position: absolute; top: .25rem; right: .25rem; }
.filename { position: absolute; inset: auto .25rem .25rem; }
@media not (any-pointer: coarse) {
  .camera { display: none; }
}
</style>
