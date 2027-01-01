<!-- packages/extensions/fireux-workspace/app/components/Workspace/Regional.vue -->
<template>
  <UCard class="record-card">
    <UForm :state="draft" :disabled="saving" @submit="save">
      <header>
        <h2>Region &amp; language</h2>
        <UButton v-if="!draft" type="button" label="Edit" icon="i-lucide-pencil" color="neutral" variant="outline"
          size="xl" @click="edit" />
      </header>
      <div class="row">
        <span><UIcon name="i-lucide-languages" />Default language</span>
        <USelect class="choice" aria-label="Default language" model-value="English" :items="['English']" size="xl" disabled />
      </div>
      <div class="row">
        <span><UIcon name="i-lucide-clock" />Time zone</span>
        <USelectMenu v-if="draft" v-model="draft.time_zone" class="choice" aria-label="Time zone" :items="zones"
          :placeholder="deviceZone" size="xl" color="neutral" />
        <strong v-else>{{ entity.identity?.time_zone || deviceZone }}</strong>
      </div>
      <div class="row">
        <span><UIcon name="i-lucide-globe" />Regional format</span>
        <USelectMenu v-if="draft" v-model="draft.locale" class="choice" aria-label="Regional format" :items="formats"
          value-key="value" :placeholder="formatName(settings.locale)" size="xl" color="neutral" />
        <strong v-else>{{ formatName(settings.locale) }}</strong>
      </div>
      <p>Format examples</p>
      <dl>
        <div v-for="(value, key) in examples" :key="key"><dt>{{ key }}</dt><dd>{{ value }}</dd></div>
      </dl>
      <UAlert v-if="error" color="error" :title="error" />
      <footer v-if="draft">
        <UButton label="Cancel" type="button" color="neutral" variant="outline" size="xl" @click="cancel" />
        <UButton label="Save" type="submit" icon="i-lucide-check" color="neutral" size="xl" :loading="saving" :disabled="!Object.keys(changes).length" />
      </footer>
    </UForm>
  </UCard>
</template>

<script setup lang="ts">
import type { WorkspaceEntity } from '../../../shared/entity'
import { regionalLocales, type RegionalSettings } from '../../../shared/settings'

const { entity, update } = defineProps<{
  entity: WorkspaceEntity & { id: string }
  update: (id: string, changes: Partial<WorkspaceEntity>, signal: AbortSignal) => Promise<unknown>
}>()
const settings = useWorkspaceSettings()
const names = new Intl.DisplayNames(['en'], { type: 'region' })
const formatName = (locale: string) => names.of(locale.slice(3)) ?? locale
const formats = regionalLocales.map(value => ({ value, label: formatName(value) }))
const deviceZone = new Intl.DateTimeFormat().resolvedOptions().timeZone
const zones = [...new Set(['UTC', deviceZone, ...Intl.supportedValuesOf('timeZone')])]
const draft = ref<RegionalSettings>()
const saving = ref(false)
const error = ref('')
const controller = new AbortController()
onScopeDispose(() => controller.abort())

const examples = computed(() => {
  const locale = draft.value?.locale ?? settings.value.locale
  const timeZone = draft.value?.time_zone ?? settings.value.timeZone
  const sample = new Date('2027-09-24T12:30:00Z')
  return {
    Date: sample.toLocaleDateString(locale, { dateStyle: 'medium', timeZone }),
    Time: sample.toLocaleTimeString(locale, { timeStyle: 'short', timeZone }),
    Number: (12345.67).toLocaleString(locale),
    Units: locale === 'en-US' ? 'mi · lb' : locale === 'en-GB' ? 'mi · kg' : 'km · kg',
  }
})
let original = entity.identity
const changes = computed(() => {
  const values: Record<string, string> = {}
  for (const [key, value] of Object.entries(draft.value ?? {})) {
    if (value && value !== original?.[key]) values[key] = value
  }
  return values
})

function edit() {
  original = entity.identity
  draft.value = { time_zone: original?.time_zone, locale: original?.locale }
}

function cancel() {
  draft.value = undefined
  error.value = ''
}

async function save() {
  if (!draft.value || !Object.keys(changes.value).length || saving.value) return
  saving.value = true
  error.value = ''
  try {
    await update(entity.id, { identity: changes.value }, controller.signal)
    cancel()
  } catch {
    if (!controller.signal.aborted) error.value = 'Could not save regional settings. Try again.'
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
header, .row, .row span, footer { display: flex; align-items: center; gap: .75rem; }
header, .row { justify-content: space-between; }
header { min-height: 2.75rem; margin-bottom: .75rem; }
h2 { font-size: var(--text-lg); font-weight: 600; }
.row { min-height: 3.75rem; padding-block: .5rem; font-size: var(--text-sm); }
.row + .row, footer { border-block-start: 1px solid var(--ui-border); }
.row strong { font-weight: 500; text-align: end; overflow-wrap: anywhere; }
.choice { inline-size: min(14rem, 52%); min-inline-size: 0; }
p, dt { color: var(--ui-text-muted); font-size: var(--text-xs); }
p { margin-block: 1.25rem .5rem; font-weight: 600; }
dl { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; padding: 1rem; border-radius: var(--ui-radius); background: var(--ui-bg-muted); }
dd { margin-top: .3rem; font-size: var(--text-sm); font-weight: 500; }
footer { margin-top: 1rem; padding-top: 1rem; justify-content: end; }
button { min-height: 2.75rem; }
@media (width < 42rem) {
  .row span > * { display: none; }
  dl { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  footer button { flex: 1; justify-content: center; }
}
</style>
