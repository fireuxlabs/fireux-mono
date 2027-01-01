<!-- packages/extensions/fireux-workspace/app/components/Workspace/Date.vue -->
<template>
  <time v-if="date && today === undefined" :datetime="date">{{ label }}</time>
  <UBadge v-else class="due" icon="i-lucide-calendar" :color="period === 'overdue' ? 'error' : period === 'today' ? 'warning' : 'neutral'" variant="soft">
    <time v-if="date" :datetime="date">{{ label }}</time>
    <span v-else>Unscheduled</span>
  </UBadge>
</template>

<script setup lang="ts">
import { workspaceDatePeriod } from '../../../shared/date'

const { date, today } = defineProps<{ date?: string; today?: string }>()
const settings = useWorkspaceSettings()
const period = computed(() => today && workspaceDatePeriod(date, today))
const label = computed(() => {
  if (!date) return ''
  const prefix = period.value === 'overdue' ? 'Overdue · ' : period.value === 'today' ? 'Today · ' : ''
  return prefix + new Date(date + 'T00:00:00Z').toLocaleDateString(settings.value.locale, {
    timeZone: 'UTC',
    day: 'numeric', month: 'short', year: date.slice(0, 4) !== today?.slice(0, 4) ? 'numeric' : undefined,
  })
})
</script>

<style scoped>
.due { color: var(--ui-text-highlighted); }
</style>
