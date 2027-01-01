<!-- packages/extensions/fireux-team/entities/TeamMember/components/Cell.vue -->
<template>
  <UPageCard class="record-card working-cell" :as="{ title: 'h2' }" :description="member.work_role">
    <template #title>
      <UAvatar :alt="member.name" aria-hidden="true" />
      {{ member.name }}
      <button type="button" :aria-label="member.name" :aria-pressed="selected" @click="$emit('select')">
        <UIcon name="i-lucide-chevron-right" aria-hidden="true" />
      </button>
    </template>
    <template #footer>
      <UBadge color="neutral" variant="soft" :label="member.status === 'active' ? 'Active' : 'Inactive'" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { TeamMemberRead } from '../shared/team-member.model'

defineProps<{ member: TeamMemberRead; selected: boolean }>()
defineEmits<{ select: [] }>()
</script>
