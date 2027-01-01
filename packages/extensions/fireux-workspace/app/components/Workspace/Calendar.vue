<!-- packages/extensions/fireux-workspace/app/components/Workspace/Calendar.vue -->
<template>
  <section class="calendar">
    <UPageHeader title="Calendar" :description="extra?.description ?? 'Task deadlines'">
      <template #links>
        <USwitch v-model="history" color="neutral" label="Include closed work" />
      </template>
    </UPageHeader>
    <UAlert v-if="taskError || extra?.error.value" color="neutral" title="Calendar unavailable">
      <template #actions><UButton label="Try again" color="neutral" @click="refreshTasks(); extra?.refresh()" /></template>
    </UAlert>
    <UProgress v-else-if="!tasks || (extra && !extra.data.value)" aria-label="Loading calendar" />
    <div v-else class="schedule">
      <UCard>
        <UCalendar v-model="selected" color="neutral" :locale="settings.locale" aria-label="Filter agenda by date">
          <template #day="{ day }">
            <span :class="{ marked: dates.has(day.toString()) }">{{ day.day }}</span>
          </template>
        </UCalendar>
        <template #footer>
          <UButton block color="neutral" variant="outline" label="Show all dates" :disabled="!selected" @click="selected = undefined" />
        </template>
      </UCard>
      <div class="agenda" aria-live="polite">
        <UEmpty v-if="!days.length" icon="i-lucide-calendar" :title="selected ? 'Nothing scheduled for this day' : 'No dated work yet'" />
        <section v-for="[date, entries] of days" :key="date">
          <h2><time :datetime="date">{{ date === today ? 'Today · ' : '' }}{{ format.format(new Date(date + 'T00:00:00Z')) }}</time></h2>
          <UPageList>
            <UPageCard v-for="entry in entries" :key="entry.to" :to="entry.to" :prefetch="false" :title="entry.title"
              :description="entry.description" :icon="entry.icon" orientation="horizontal" />
          </UPageList>
        </section>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { CalendarProps } from '@nuxt/ui'
import type { EntityReference } from 'fireux-core/app-user'

const { parent } = defineProps<{ parent: EntityReference }>()
const { data: tasks, error: taskError, refresh: refreshTasks } = useTask(parent).read()
const useEntries = inject<((parent: EntityReference) => {
  description: string
  data: Ref<{ date: string; title: string; description: string; icon: string; to: string; active: boolean }[] | undefined>
  error: Ref<unknown>
  refresh: () => Promise<void>
}) | undefined>('calendarEntries', undefined)
const extra = useEntries?.(parent)
const today = useWorkspaceToday()
const history = ref(false)
const selected = shallowRef<CalendarProps['modelValue']>()
const settings = useWorkspaceSettings()
const format = computed(() => new Intl.DateTimeFormat(settings.value.locale, { dateStyle: 'full', timeZone: 'UTC' }))
const dates = computed(() => {
  const entries = []
  for (const task of tasks.value ?? []) {
    if (task.due_on && (history.value || task.status !== 'done')) entries.push({
      date: task.due_on, title: task.name, description: task.status === 'done' ? 'Task · completed' : task.status === 'in_progress' ? 'Task · in progress' : 'Task due',
      icon: 'i-lucide-list-checks', to: '/workspace/tasks/' + encodeURIComponent(task.id),
    })
  }
  for (const entry of extra?.data.value ?? []) {
    if (history.value || entry.active) entries.push(entry)
  }
  return Map.groupBy(entries.sort((a, b) => a.date.localeCompare(b.date)), entry => entry.date)
})
const days = computed(() => [...dates.value].filter(([date]) => !selected.value || date === selected.value.toString()))
</script>

<style scoped>
.calendar, .agenda, .schedule { display: grid; gap: 1.5rem; align-items: start; grid-template-columns: minmax(0, 1fr); }
.calendar { container-type: inline-size; }
.marked { font-weight: 700; text-decoration: underline .15rem; text-underline-offset: .25rem; }
h2 { margin-block-end: .625rem; font-weight: 600; }
@container (width >= 43rem) {
  .schedule { grid-template-columns: 20rem minmax(0, 1fr); }
}
</style>
