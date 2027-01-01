<!-- packages/extensions/fireux-team/entities/TeamMember/components/Collection.vue -->
<template>
  <WorkspaceWorkingIndex title="Team" :records="records" :open-record="memberTo"
    :search-text="member => [member.name, member.work_role].join(' ')">
    <template v-if="members" #actions>
      <USelect v-model="filter" aria-label="Member status" color="neutral" size="xl" :items="['All', 'Active', 'Inactive']" />
      <UModal title="Add team member" :dismissible="!form?.saving" :close="!form?.saving">
        <UButton color="neutral" size="xl" icon="i-lucide-user-plus" label="Add member" />
        <template #body="{ close }">
          <TeamMemberForm ref="form" :submit="create" @close="close()" />
        </template>
      </UModal>
    </template>
    <template #cell="{ record, selected, select }">
      <TeamMemberCell :member="record" :selected="selected" @select="select" />
    </template>
    <template #focus="{ record }">
      <TeamMemberInFocus :member="record" :to="memberTo(record.id)" />
    </template>
    <UAlert v-if="error" color="neutral" :title="error">
      <template #actions><UButton color="neutral" label="Try again" @click="refresh()" /></template>
    </UAlert>
    <UProgress v-else-if="!members" aria-label="Loading team" />
    <UEmpty v-else icon="i-lucide-users" :title="members.length ? 'No matching members' : 'No team members yet'" />
  </WorkspaceWorkingIndex>
</template>

<script setup lang="ts">
import type { EntityReference } from 'fireux-core/app-user'
import type { TeamMemberCreate } from '../shared/team-member.model'

const { parent, memberTo } = defineProps<{ parent: EntityReference; memberTo: (id: string) => string }>()
const directory = useTeamMember(parent)
const { data: members, error, refresh } = directory.read()
const form = useTemplateRef('form')
const filter = ref('All')
const records = computed(() => members.value?.filter(member =>
  filter.value === 'All' || member.status === filter.value.toLowerCase()))

async function create(input: TeamMemberCreate, signal: AbortSignal) {
  const saved = await directory.create(input, signal)
  if (!signal.aborted) await navigateTo(memberTo(saved.id))
}
</script>
