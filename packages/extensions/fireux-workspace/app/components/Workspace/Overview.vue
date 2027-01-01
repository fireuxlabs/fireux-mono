<!-- packages/extensions/fireux-workspace/app/components/Workspace/Overview.vue -->
<template>
  <section class="workspace-column overview">
    <UPageHeader class="record-heading" title="Overview" />
    <UProgress v-if="user === undefined || (user && status === 'pending')" aria-label="Loading Workspace" />
    <UEmpty v-else-if="!user" icon="i-lucide-user-round" title="Sign in to open your Workspace">
      <template #actions>
        <UButton to="/account" color="neutral" size="xl" label="Sign in" />
      </template>
    </UEmpty>
    <UAlert v-else-if="error || !current" color="error" title="Could not load your Workspace.">
      <template #actions><UButton color="neutral" size="xl" label="Retry" @click="refresh()" /></template>
    </UAlert>
    <template v-else>
      <UCard v-if="entityId" class="record-card">
        <p class="eyebrow">Current {{ workspace }}</p>
        <h2 class="record-identity">
          <UAvatar v-if="identity" :alt="identity.name" size="xl" class="record-monogram" aria-hidden="true" />
          {{ identity?.name ?? entityId }}
        </h2>
        <template #footer>
          <UButton
            :to="home" color="neutral" size="xl"
            label="Open workspace" trailing-icon="i-lucide-arrow-right"
          />
        </template>
      </UCard>
      <UEmpty v-else icon="i-lucide-folder-open" :title="`No ${workspace} selected`">
        <template v-if="current.canCreate && (!route.meta.workspace || auth?.emulatorConfig)" #actions>
          <UButton :to="route.meta.workspace ? home : '/workspace/identity'" color="neutral" size="xl" label="Open workspace" />
        </template>
      </UEmpty>
      <section v-if="others.length" aria-labelledby="linked-workspaces">
        <h2 id="linked-workspaces" class="eyebrow">{{ entityId ? 'Other workspaces' : 'Linked workspaces' }}</h2>
        <UPageList divide>
          <div v-for="ref in others" :key="`${ref.type}:${ref.id}`" class="reference" role="listitem">
            <div>
              <UBadge color="neutral" variant="subtle" :label="ref.type" />
              <p>{{ ref.id }}</p>
            </div>
            <UButton
              v-if="ref.type === workspace"
              :aria-label="`Open ${ref.type} ${ref.id}`"
              color="neutral" variant="outline" size="xl" label="Open" trailing-icon="i-lucide-arrow-right"
              @click="open(ref.id)"
            />
          </div>
        </UPageList>
      </section>
    </template>
  </section>
</template>

<script setup lang="ts">
const emit = defineEmits<{ opening: [pending: boolean] }>()
const route = useRoute()
const { auth, user } = useAuth()
const { workspace, home, current, entityId, status, error, refresh, select } = useWorkspace()
const identity = inject<ReturnType<typeof useWorkspaceIdentity>>('workspaceIdentity')?.identity
const others = computed(() => current.value?.myWorkspaces.filter(
  ref => ref.type !== workspace.value || ref.id !== entityId.value,
) ?? [])

async function open(id: string) {
  if (!select(id)) return
  emit('opening', true)
  try {
    await navigateTo(home.value)
  } finally {
    emit('opening', false)
  }
}
</script>

<style scoped>
.eyebrow {
  margin-block-end: calc(3 * var(--spacing));
  color: var(--ui-text-toned);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-semibold);
  letter-spacing: .1em;
  text-transform: uppercase;
}

.record-identity {
  justify-content: start;
  font-size: clamp(1.5rem, 3vw, 2rem);
}

.reference {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: calc(3 * var(--spacing));
  padding-block: calc(4 * var(--spacing));
}

.reference > div { flex: 1 1 13rem; min-width: 0; }
.reference p {
  margin-block-start: var(--spacing);
  color: var(--ui-text-toned);
  font-size: var(--text-sm);
}

.overview :is(a, button) {
  min-block-size: calc(11 * var(--spacing));
}
.overview :focus-visible {
  outline: 2px solid var(--ui-text-highlighted);
  outline-offset: 2px;
}

@media (width < 30rem) {
  .overview :is(.reference button, .record-card a) { width: 100%; justify-content: center; }
}
</style>
