<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Import.vue -->
<template>
  <div class="workspace-form">
    <template v-if="progress">
      <p role="status">{{ progress }}</p>
      <UProgress :aria-label="progress" />
    </template>
    <template v-else-if="proposal">
      <div>
        <h3>Review menu</h3>
        <p>
          {{ proposal.draft.sections.length }} {{ proposal.draft.sections.length === 1 ? 'section' : 'sections' }} ·
          {{ offerings.length }} {{ offerings.length === 1 ? 'offering' : 'offerings' }}
        </p>
      </div>
      <UAlert v-if="proposal.checks.length" color="neutral" variant="subtle" title="Check against the original">
        <template #description>
          <ul><li v-for="(check, index) in proposal.checks" :key="index">{{ check }}</li></ul>
        </template>
      </UAlert>
      <UFormField label="Menu name" required>
        <UInput v-model="proposal.draft.name" class="field" maxlength="80" />
      </UFormField>
      <UFormField label="Menu description">
        <UTextarea v-model="proposal.draft.description" class="field" :rows="1" autoresize maxlength="500" />
      </UFormField>
      <p>Items match by name, description and category. Prices apply only to this menu.</p>
      <section v-for="(section, index) in proposal.draft.sections" :key="index" class="workspace-form">
        <USeparator :label="'Section ' + (index + 1)" />
        <UFormField label="Section name" required>
          <UInput v-model="section.name" class="field" maxlength="80" />
        </UFormField>
        <fieldset v-for="(row, position) in section.rows" :key="position" class="offering">
          <legend>Item {{ position + 1 }}</legend>
          <div class="pair">
            <UFormField label="Item name" required>
              <UInput v-model="row.name" class="field" maxlength="80" />
            </UFormField>
            <UFormField label="Category">
              <USelect v-model="row.category" class="field" :items="categories" />
            </UFormField>
          </div>
          <UFormField label="Item description">
            <UTextarea v-model="row.description" class="field" :rows="1" autoresize maxlength="500" />
          </UFormField>
          <UFormField v-if="!row.options.length" label="Selling price" :hint="currency"
            :error="Number.isNaN(parsePrice(row.price)) ? 'Use up to two decimal places.' : undefined">
            <UInput v-model.trim="row.price" inputmode="decimal" class="field" placeholder="Unpriced" />
          </UFormField>
          <template v-for="group in groups" :key="group.key">
            <div v-for="(choice, choiceIndex) in row[group.key]" :key="choiceIndex" class="pair">
              <UFormField :label="group.label + ' name'" required>
                <UInput v-model="choice.name" class="field" maxlength="80" />
              </UFormField>
              <UFormField :label="group.label + ' price'" :hint="currency" required
                :error="!isPrice(parsePrice(choice.price)) ? 'Check price.' : undefined">
                <UInput v-model.trim="choice.price" inputmode="decimal" class="field" />
              </UFormField>
            </div>
          </template>
        </fieldset>
      </section>
      <p>Importing the same files again reopens the saved menu without applying corrections.</p>
      <p v-if="invalid" role="alert">Check required names and prices before importing.</p>
      <UButton :label="failure ? 'Retry save' : 'Confirm and import'" :disabled="invalid" color="neutral" size="xl" block @click="upload" />
      <UButton label="Back to files" color="neutral" variant="ghost" block @click="proposal = undefined" />
    </template>
    <template v-else>
      <UFileUpload v-model="files" multiple layout="list" :file-image="false"
        accept=".pdf,application/pdf,image/jpeg,image/png,image/webp" label="Choose PDFs or photos"
        description="Up to 8 pages in order · 12 MB per file" @reject="rejected" />
      <UFileUpload v-slot="{ open }" accept="image/*" capture="environment" :dropzone="false"
        :preview="false" reset @update:model-value="file => file && (files = [...files, file])">
        <UButton class="camera" label="Take photo" icon="i-lucide-camera" color="neutral" variant="outline" block @click="open()" />
      </UFileUpload>
      <UButton v-if="files.length" label="Review menu" color="neutral" size="xl" block @click="upload" />
    </template>
    <UAlert v-if="failure" color="error" :title="failure" />
  </div>
</template>

<script setup lang="ts">
import { itemCategories } from '../../Item/shared/item.model'
import { isPrice, parsePrice } from '../../Kitchen/shared/price'
import { MenuReadError, type MenuImport } from '../shared/import'

const props = defineProps<{
  currency: string
  submit: (draft: MenuImport, signal: AbortSignal) => Promise<boolean>
}>()
const emit = defineEmits<{ close: [] }>()
const files = ref<File[]>([])
const proposal = ref<{ draft: MenuImport; checks: string[] }>()
const categories = [...itemCategories]
const groups = [{ key: 'options', label: 'Option' }, { key: 'extras', label: 'Extra' }] as const
const offerings = computed(() => proposal.value?.draft.sections.flatMap(section => section.rows) ?? [])
const invalid = computed(() => {
  const draft = proposal.value?.draft
  return !draft?.name.trim() || draft.sections.some(section => !section.name.trim()) ||
    offerings.value.some(row => !row.name.trim() || Number.isNaN(parsePrice(row.price)) ||
      [...row.options, ...row.extras].some(choice => !choice.name.trim() || !isPrice(parsePrice(choice.price))))
})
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
      return
    }
    if (invalid.value) return
    progress.value = 'Saving Menu…'
    const saved = await props.submit(proposal.value.draft, signal)
    if (signal.aborted) return
    if (saved) emit('close')
    else failure.value = 'Menus are unavailable. Reopen the upload and try again.'
  } catch (error) {
    if (signal.aborted) return
    const response = error as { statusCode?: number; data?: { statusMessage?: string; data?: { item?: string } } }
    const item = response.data?.data?.item
    if (item) failure.value = `Check “${item}” in Items. Resolve duplicate names or missing descriptions before retrying.`
    else if (error instanceof MenuReadError) failure.value = error.message
    else if (response.statusCode === 503) failure.value = 'Import is unavailable on this connection.'
    else if (response.statusCode === 400 || response.statusCode === 409) failure.value = response.data?.statusMessage || 'Check the Menu and try again.'
    else failure.value = 'Import failed. Check your connection and try again.'
  } finally {
    progress.value = ''
  }
}
</script>

<style scoped>
h3 { font-size: var(--text-xl); font-weight: 600; }
.offering {
  display: grid;
  gap: .75rem;
  min-width: 0;
  padding: .875rem;
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius);
}
legend { padding-inline: .375rem; font-weight: 600; }
.pair { display: grid; gap: .75rem; grid-template-columns: minmax(0, 1fr) 8rem; }
@media (width < 380px) {
  .pair { grid-template-columns: minmax(0, 1fr); }
}
@media not (any-pointer: coarse) {
  .camera { display: none; }
}
</style>
