<!-- packages/extensions/fireux-team/entities/TeamMember/components/Detail.vue -->
<template>
  <section class="workspace-column">
    <div><UButton :to="backTo" color="neutral" variant="ghost" icon="i-lucide-arrow-left" label="Team" /></div>
    <UAlert v-if="error" color="neutral" :title="error">
      <template #actions><UButton color="neutral" label="Try again" @click="refresh()" /></template>
    </UAlert>
    <template v-else-if="member?.id === id">
      <UCard v-if="original" class="record-card">
        <template #header><h1>Edit team member</h1></template>
        <TeamMemberForm :member="original" :submit="save" @close="original = undefined" />
      </UCard>
      <TeamMemberInFocus v-else :member="member">
        <div class="actions">
          <UButton color="neutral" size="xl" label="Edit" :disabled="busy" @click="original = member" />
          <UButton color="neutral" size="xl" variant="outline" :loading="busy"
            :label="member.status === 'active' ? 'Deactivate' : 'Reactivate'" @click="toggle" />
        </div>
        <UAlert v-if="failure" color="error" :title="failure" />
      </TeamMemberInFocus>
    </template>
    <UProgress v-else aria-label="Loading team member" />
  </section>
</template>

<script setup lang="ts">
import type { EntityReference } from 'fireux-core/app-user'
import type { TeamMemberRead, TeamMemberCreate, TeamMemberUpdate } from '../shared/team-member.model'

const { parent, id, backTo } = defineProps<{ parent: EntityReference; id: string; backTo: string }>()
const directory = useTeamMember(parent)
const { data: member, error, refresh } = directory.read(id)
const original = shallowRef<TeamMemberRead>()
const busy = ref(false)
const failure = ref('')
const controller = new AbortController()
onBeforeUnmount(() => controller.abort())

async function save(input: TeamMemberCreate, signal: AbortSignal) {
  const changes: TeamMemberUpdate = {}
  if (input.name !== original.value?.name) changes.name = input.name
  if (input.work_role !== original.value?.work_role) changes.work_role = input.work_role ?? null
  if (Object.keys(changes).length) await directory.update(id, changes, signal)
}

async function toggle() {
  if (!member.value || busy.value) return
  busy.value = true
  failure.value = ''
  try {
    await directory.update(id, { status: member.value.status === 'active' ? 'inactive' : 'active' }, controller.signal)
  } catch {
    failure.value = 'Could not change member status.'
  } finally {
    busy.value = false
  }
}
</script>

<style scoped>
.actions { display: flex; flex-wrap: wrap; gap: .75rem; }
</style>
