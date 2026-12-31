<!-- packages/extensions/fireux-workspace/app/components/Workspace/Detail.vue -->
<template>
  <section class="workspace-surface">
    <UProgress v-if="user === undefined || (user && membership === 'pending')" aria-label="Loading Workspace" />
    <UEmpty v-else-if="!user" icon="i-lucide-user-round" title="Sign in to open your Workspace">
      <template #actions>
        <UButton to="/account" color="neutral" size="xl" label="Account" trailing-icon="i-lucide-arrow-right" />
      </template>
    </UEmpty>
    <UAlert v-else-if="membershipError || !current" color="error" title="Could not load your Workspace.">
      <template #actions><UButton label="Retry" color="neutral" size="xl" @click="reload()" /></template>
    </UAlert>
    <template v-else-if="!entityId && current.canCreate && writable && create">
      <WorkspaceCreate :key="user.uid" :label="label.toLowerCase()" :loading="!!creating" @submit="createFirst" />
      <UAlert v-if="failed" color="error" :title="`Could not create your ${label}.`" />
    </template>
    <UEmpty v-else-if="!entityId" icon="i-lucide-folder-open" :title="`No ${label} selected`" />
    <UProgress v-else-if="status === 'pending'" :aria-label="`Loading ${label}`" />
    <UAlert v-else-if="entityId && !entity" color="error" :title="`Could not load your ${label}.`">
      <template #actions><UButton label="Retry" color="neutral" size="xl" @click="refresh()" /></template>
    </UAlert>
    <UCard v-else-if="entity && entityId" class="workspace-sheet">
      <div class="workspace-stack">
        <header class="record-summary">
          <p class="workspace-eyebrow">{{ label }}</p>
          <h1 class="workspace-name">
            <span v-if="editor?.image" class="record-identity">
              <UAvatar :src="editor.image" :alt="entity.name" size="xl" class="record-monogram" aria-hidden="true" />
              {{ entity.name }}
            </span>
            <slot v-else name="title">{{ entity.name }}</slot>
          </h1>
        </header>
        <WorkspaceEdit
          v-if="writable && update"
          ref="editor"
          :key="`${user.uid}:${entityId}`"
          :id="entityId"
          :logo-path="logoPath"
          :entity="entity"
          :update="update"
        />
        <p v-else-if="entity.description" class="workspace-description">{{ entity.description }}</p>
      </div>
    </UCard>
  </section>
</template>

<script setup lang="ts">
import type { WorkspaceEntity } from '../../../shared/entity'

const { label, entity, status, refresh, create, update } = defineProps<{
  label: string
  logoPath?: `/api/${string}`
  entity?: WorkspaceEntity
  status: string
  refresh: () => Promise<unknown>
  create?: (input: WorkspaceEntity, signal: AbortSignal) => Promise<{ id: string } | void>
  update?: (id: string, changes: Partial<WorkspaceEntity>, signal: AbortSignal) => Promise<unknown>
}>()
const { auth, user } = useAuth()
const editor = useTemplateRef('editor')
const writable = !!auth?.emulatorConfig
const { current, entityId, status: membership, error: membershipError, refresh: reload, select, workspaceTo } = useWorkspace()
const creating = shallowRef<AbortController>()
const failed = ref(false)

function reset() {
  creating.value?.abort()
  creating.value = undefined
  failed.value = false
}
watch(() => user.value?.uid, reset, { flush: 'sync' })
onScopeDispose(reset)

async function createFirst(input: WorkspaceEntity) {
  if (!writable || !create || !current.value?.canCreate || entityId.value || creating.value) return
  const request = new AbortController()
  creating.value = request
  failed.value = false
  try {
    const saved = await create(input, request.signal)
    if (request.signal.aborted) return
    // A concurrent first creation returns 204. Reacquire its reference too.
    await reload()
    if (request.signal.aborted || !current.value) return
    const id = saved?.id ?? entityId.value
    if (id && select(id)) await navigateTo(workspaceTo('/workspace'), { replace: true })
  } catch {
    if (!request.signal.aborted) failed.value = true
  } finally {
    if (creating.value === request) creating.value = undefined
  }
}
</script>

<style>
/* Shared by the selected Entity, its first-create form and the basic editor. */
.workspace-surface {
  display: grid;
  gap: calc(4 * var(--spacing));
  max-inline-size: 42rem;
  margin-inline: auto;
  padding-block: clamp(1rem, 4vw, 4rem);
  overflow-wrap: anywhere;
}

.workspace-sheet {
  border-radius: calc(3 * var(--ui-radius));
  padding: clamp(0rem, 1vw, .75rem);
  box-shadow: var(--shadow-sm), 0 0 0 1px var(--ui-border);
}

.workspace-sheet .record-monogram img {
  object-fit: contain;
}

.workspace-stack,
.workspace-fields {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: calc(6 * var(--spacing));
}

.workspace-fields {
  gap: calc(5 * var(--spacing));
}

.workspace-eyebrow {
  display: flex;
  align-items: center;
  gap: calc(2.5 * var(--spacing));
  margin-block-end: calc(4 * var(--spacing));
  font-size: var(--text-xs);
  font-weight: var(--font-weight-semibold);
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--ui-text-toned);
}

.workspace-eyebrow::before,
.workspace-new::before {
  content: '';
  display: block;
  inline-size: calc(8 * var(--spacing));
  block-size: var(--spacing);
  border-radius: var(--ui-radius);
  background: var(--ui-primary);
}

.workspace-new::before {
  margin-block-end: calc(4 * var(--spacing));
}

.workspace-new,
.workspace-sheet .workspace-name {
  color: var(--ui-text-highlighted);
  font-size: clamp(1.625rem, 4vw, 2.25rem);
  font-weight: var(--font-weight-bold);
  letter-spacing: -.035em;
  line-height: 1.15;
}

.workspace-description {
  white-space: pre-wrap;
  color: var(--ui-text-toned);
  line-height: 1.6;
}

.workspace-input {
  inline-size: 100%;
}

.workspace-input :is(input, textarea),
.workspace-surface button {
  min-block-size: calc(11 * var(--spacing));
  font-size: var(--text-base);
}

.workspace-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: calc(3 * var(--spacing));
  border-block-start: 1px solid var(--ui-border);
  padding-block-start: calc(5 * var(--spacing));
}

.workspace-buttons button {
  justify-content: center;
  padding-inline: calc(5 * var(--spacing));
}

.workspace-surface :focus-visible {
  outline: 2px solid var(--ui-text-highlighted);
  outline-offset: 2px;
}

@media (width < 40rem) {
  .workspace-buttons button {
    flex: 1 1 auto;
  }
}
</style>
