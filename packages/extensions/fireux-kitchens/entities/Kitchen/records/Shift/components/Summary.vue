<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Shift/components/Summary.vue -->
<template>
  <UPage>
    <UPageHeader
      :title="reports ? 'Reports' : data?.kitchenName || 'Overview'"
      :description="
        reports
          ? 'Service totals for the selected dates.'
          : 'Your service at a glance.'
      "
    >
      <template #links>
        <UButton
          v-if="!reports"
          label="Manage Menus"
          to="/workspace/menus"
          icon="i-lucide-book-open"
        />
        <UButton
          v-else
          label="Refresh"
          icon="i-lucide-refresh-cw"
          @click="refresh()"
        />
      </template>
    </UPageHeader>
    <UPageBody>
      <UAlert
        v-if="error"
        title="Could not load service records."
        color="error"
      />
      <UProgress v-else-if="!data" />
      <template v-else>
        <UFormField :label="reports ? 'From' : 'Service date'"
          ><UInput v-model="from" type="date"
        /></UFormField>
        <UFormField v-if="reports" label="Through"
          ><UInput v-model="until" type="date"
        /></UFormField>
        <UAlert
          v-if="!from || (reports && (!until || from > until))"
          title="Select a valid date range."
          color="warning"
        />
        <template v-else>
          <UPageGrid>
            <UPageCard
              v-for="card in cards"
              :key="card.title"
              :title="card.title"
              :description="card.description"
              :icon="card.icon"
              :to="{ path: card.to, query: { date: from } }"
              variant="subtle"
            />
          </UPageGrid>
          <UPageHeader :title="reports ? 'Service log' : 'Needs attention'" />
          <UEmpty
            v-if="!list.length"
            :title="
              reports
                ? 'No records in this period'
                : 'No outstanding entries for this date'
            "
          />
          <UPageList divide>
            <UPageCard
              v-for="row in list"
              :key="row.id"
              :title="row.subject"
              variant="ghost"
              :description="
                [
                  row.date,
                  row.time,
                  shiftBooks[row.book].title,
                  row.state,
                  row.detail,
                ].join(' · ')
              "
              :to="{ path: routes[row.book], query: { date: row.date } }"
            />
          </UPageList>
        </template>
      </template>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'
import { shiftBooks, type ShiftBook } from '../shared/shift.model'

const props = defineProps<{ reports?: boolean }>()
const { kitchenId } = useKitchenWorkspace()
const { data, error, refresh } = useKitchenShift(kitchenId)
const now = new Date()
const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10)
const from = ref(today)
const until = ref(today)
const routes = {
  team: '/workspace/team',
  bookings: '/workspace/bookings',
  prep: '/workspace/prep-and-production',
  stock: '/workspace/stock-and-purchasing',
  safety: '/workspace/food-safety',
  equipment: '/workspace/equipment',
  finance: '/workspace/finance',
}
const rows = computed(() =>
  (data.value?.entries ?? [])
    .filter(
      (row) =>
        row.date >= from.value &&
        row.date <= (props.reports ? until.value : from.value)
    )
    .sort(
      (a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time)
    )
)
const list = computed(() =>
  rows.value.filter(
    (row) =>
      props.reports ||
      [
        'Confirmed',
        'To prep',
        'In progress',
        'To buy',
        'Ordered',
        'Follow up',
        'Reported',
        'Service booked',
        'Due',
      ].includes(row.state)
  )
)
const cards = computed(() =>
  (Object.keys(routes) as ShiftBook[]).map((book) => {
    const spec = shiftBooks[book]
    const entries = rows.value.filter(
      (row) => row.book === book && !['Cancelled', 'Voided'].includes(row.state)
    )
    let description = spec.states
      .slice(0, -1)
      .map(
        (state) =>
          `${entries.filter((row) => row.state === state).length} ${state.toLowerCase()}`
      )
      .join(' · ')
    if (book === 'bookings')
      description = `${entries.reduce((n, row) => n + Number(row.quantity), 0)} covers · ${entries.length} ${entries.length === 1 ? 'booking' : 'bookings'}`
    if (book === 'finance' && data.value?.currency) {
      const cents = entries.reduce(
        (n, row) => n + Math.round(Number(row.quantity) * 100),
        0
      )
      description = `${formatPrice(cents / 100, data.value.currency)} recorded · ${entries.filter((row) => row.state === 'Due').length} due`
    }
    return { title: spec.title, icon: spec.icon, description, to: routes[book] }
  })
)
</script>
