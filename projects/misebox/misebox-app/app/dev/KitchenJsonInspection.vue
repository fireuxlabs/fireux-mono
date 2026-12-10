<!-- projects/misebox/misebox-app/app/dev/KitchenJsonInspection.vue -->
<template>
  <UCard>
    <template #header>
      <h2>Kitchen model inspection</h2>
    </template>

    <UButton label="Copy Firestore JSON" :disabled="!raw" @click="copy(raw, 'Firestore')" />
    <UButton label="Copy API JSON" :disabled="!api" @click="copy(api, 'API')" />

    <UAlert v-if="error" color="error" variant="subtle" title="Could not load the saved Kitchen documents." />

    <h3>Native model</h3>
    <pre><code>{{ model.trim() }}</code></pre>

    <p>Status remains a separate lifecycle decision. Existing archived status is preserved.</p>

    <h3>Proposed alignment</h3>
    <p>The preview preserves every saved field. Only the values in “set” are proposed additions. Names and ownership need evidence before they can be added.</p>
    <UButton label="Copy alignment preview" :disabled="!alignmentJson" @click="copy(alignmentJson, 'Alignment preview')" />

    <h3>Comparison</h3>
    <p>The API supplies the document ID and an empty description when absent, and omits ownership and historical fields from the directory response.</p>
    <ul>
      <li v-for="row in comparison" :key="row.id">
        <details>
          <summary>
            {{ row.label === row.id ? row.alignment.reference[0]?.value || row.id : row.label }}
            <template v-if="row.label !== row.id || row.alignment.reference.length"> · {{ row.id }}</template>
          </summary>
          <ul v-if="row.alignment.reference.length" aria-label="Saved Kitchen references">
            <li v-for="reference in row.alignment.reference" :key="reference.field">
              <code>{{ reference.field }}</code> {{ reference.value }}
            </li>
          </ul>
          <p v-else>No saved name, slug or explicit Place reference was found.</p>
          <dl>
            <dt>Missing required model fields</dt>
            <dd>{{ row.missing.join(', ') || 'None' }}</dd>
            <dt>Incorrect model field types</dt>
            <dd>{{ row.invalid.join(', ') || 'None' }}</dd>
            <dt>Stored fields outside the model</dt>
            <dd>{{ row.extra.join(', ') || 'None' }}</dd>
            <dt>Historical identity fields present</dt>
            <dd>{{ row.historical.join(', ') || 'None' }}</dd>
            <dt>Stored fields omitted by the API</dt>
            <dd>{{ row.omitted.join(', ') || 'None' }}</dd>
            <dt>API values absent from or different to the stored fields</dt>
            <dd>{{ row.changed.join(', ') || 'None' }}</dd>
          </dl>
          <details>
            <summary>Existing document and API response</summary>
            <pre><code>{{ JSON.stringify({ documentId: row.id, data: row.fields }, null, 2) }}</code></pre>
            <pre><code>{{ JSON.stringify(row.projected ?? null, null, 2) }}</code></pre>
          </details>
          <details>
            <summary>Proposed fields, changes and outstanding decisions</summary>
            <pre><code>{{ JSON.stringify(row.alignment, null, 2) }}</code></pre>
          </details>
          <details>
            <summary>Document with proposed additions</summary>
            <pre><code>{{ JSON.stringify({ documentId: row.id, data: { ...row.fields, ...row.alignment.set } }, null, 2) }}</code></pre>
          </details>
        </details>
      </li>
    </ul>
  </UCard>
</template>

<script setup lang="ts">
import type { InternalApi } from 'nitropack/types'
import model from 'fireux-kitchens/entities/Kitchen/server/kitchen.model?raw'
import { previewKitchenAlignment } from './kitchen-alignment'

const props = defineProps<{ response?: InternalApi['/api/kitchen/collection']['get'] }>()
const { $firebaseFetch } = useNuxtApp()
const session = useAuth()
const uid = session.uid.value
const path = '/api/dev/kitchen-documents'
const { data, error } = useFetch(path, {
  $fetch: $firebaseFetch,
  key: `${uid ?? ''}:${path}`,
  server: false,
  serialize: false,
  enabled: () => Boolean(uid && uid === session.uid.value),
  watch: false,
  dedupe: 'defer',
})
const raw = computed(() => uid === session.uid.value ? data.value?.json : undefined)
const api = computed(() => props.response === undefined ? undefined : JSON.stringify(props.response, null, 2))
const toast = useToast()

const comparison = computed(() => {
  if (!raw.value || !props.response) return []
  const documents = JSON.parse(raw.value) as { documentId: string; data: Record<string, unknown> }[]
  const byId = new Map(props.response.map(kitchen => [kitchen.id, kitchen]))
  return documents.map(({ documentId, data: fields }) => {
    const projected = byId.get(documentId)
    const identity = fields.identity && typeof fields.identity === 'object' ? fields.identity : {}
    return {
      id: documentId,
      fields,
      projected,
      alignment: previewKitchenAlignment(documentId, fields),
      label: projected?.name ?? 'Absent from API',
      missing: ['name', 'description', 'owner_id'].filter(key => !Object.hasOwn(fields, key)),
      invalid: [
        ...['name', 'description', 'slug', 'owner_id', 'currency', 'context', 'place_id']
          .filter(key => Object.hasOwn(fields, key) && typeof fields[key] !== 'string'),
        ...(Object.hasOwn(fields, 'visible') && typeof fields.visible !== 'boolean' ? ['visible'] : []),
      ],
      extra: Object.keys(fields).filter(key => !['name', 'description', 'slug', 'owner_id', 'currency', 'visible', 'context', 'place_id'].includes(key)),
      historical: [
        ...['id', 'slug', 'placeId', 'place_id'].filter(key => Object.hasOwn(fields, key)),
        ...['name', 'slug', 'source'].filter(key => Object.hasOwn(identity, key)).map(key => `identity.${key}`),
      ],
      omitted: Object.keys(fields).filter(key => !projected || !Object.hasOwn(projected, key)),
      changed: Object.entries(projected ?? {}).filter(([key, value]) => !Object.hasOwn(fields, key) || fields[key] !== value).map(([key]) => key),
    }
  })
})

const alignmentJson = computed(() => raw.value && props.response
  ? JSON.stringify(comparison.value.map(row => row.alignment), null, 2)
  : undefined)

async function copy(json: string | undefined, source: 'Firestore' | 'API' | 'Alignment preview') {
  if (json === undefined) return
  try {
    await navigator.clipboard.writeText(json)
    toast.add({ title: `${source} JSON copied` })
  } catch {
    toast.add({ title: `Could not copy ${source} JSON`, color: 'error' })
  }
}
</script>
