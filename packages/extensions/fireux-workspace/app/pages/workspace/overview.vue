<!-- packages/extensions/fireux-workspace/app/pages/workspace/overview.vue -->
<template>
  <section class="overview">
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
            to="/workspace" color="neutral" size="xl"
            label="Open workspace" trailing-icon="i-lucide-arrow-right"
          />
        </template>
      </UCard>
      <UEmpty v-else icon="i-lucide-folder-open" :title="`No ${workspace} selected`">
        <template v-if="current.canCreate && auth?.emulatorConfig" #actions>
          <UButton to="/workspace" color="neutral" size="xl" label="Open workspace" />
        </template>
      </UEmpty>
      <section v-if="others.length">
        <h2 class="eyebrow">{{ entityId ? 'Other workspaces' : 'Linked workspaces' }}</h2>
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
              @click="select(ref.id) && navigateTo('/workspace')"
            />
          </div>
        </UPageList>
      </section>
    </template>
  </section>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Overview', icon: 'i-lucide-layout-dashboard', order: 0 },
})

const { workspace } = useAppConfig().app
const { auth, user } = useAuth()
const { current, entityId, status, error, refresh, select } = useWorkspace()
const identity = inject<ReturnType<typeof useWorkspaceIdentity>>('workspaceIdentity')
const others = computed(() => current.value?.myWorkspaces.filter(
  ref => ref.type !== workspace || ref.id !== entityId.value,
) ?? [])
</script>

<style scoped>
.overview {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: calc(6 * var(--spacing));
  max-inline-size: 42rem;
  margin-inline: auto;
  overflow-wrap: anywhere;
}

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
  gap: calc(3 * var(--spacing));
  padding-block: calc(4 * var(--spacing));
}

.reference p {
  margin-block-start: var(--spacing);
  color: var(--ui-text-toned);
  font-size: var(--text-sm);
}

.overview :is(a, button) {
  min-block-size: calc(11 * var(--spacing));
}
</style>
