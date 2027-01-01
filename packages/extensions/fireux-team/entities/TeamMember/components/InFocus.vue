<!-- packages/extensions/fireux-team/entities/TeamMember/components/InFocus.vue -->
<template>
  <UCard class="record-card">
    <div class="focus">
      <UAvatar :alt="member.name" size="2xl" aria-hidden="true" />
      <component :is="to ? 'h3' : 'h1'">{{ member.name }}</component>
      <p v-if="member.work_role">{{ member.work_role }}</p>
      <UBadge color="neutral" variant="soft" :label="member.status === 'active' ? 'Active' : 'Inactive'" />
      <UButton v-if="to" color="neutral" size="xl" :to="to" :prefetch="false" label="Open member" />
      <slot />
    </div>
  </UCard>
</template>

<script setup lang="ts">
import type { TeamMemberRead } from '../shared/team-member.model'

defineProps<{ member: TeamMemberRead; to?: string }>()
</script>

<style scoped>
.focus { display: grid; justify-items: start; gap: .75rem; overflow-wrap: anywhere; }
.focus :is(h1, h3) { font-size: var(--text-xl); font-weight: 600; }
</style>
