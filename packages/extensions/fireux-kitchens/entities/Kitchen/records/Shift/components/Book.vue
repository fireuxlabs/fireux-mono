<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Shift/components/Book.vue -->
<template>
  <UPage>
    <UPageHeader
      :headline="data?.kitchenName"
      :title="spec.title"
      :description="spec.description"
    >
      <template #links>
        <UButton
          :label="spec.action"
          icon="i-lucide-plus"
          :disabled="!data || needsCurrency"
          @click="begin()"
        />
      </template>
    </UPageHeader>
    <UPageBody>
      <UAlert v-if="error" color="error" title="Could not load the shift book.">
        <template #actions
          ><UButton label="Try again" @click="refresh()"
        /></template>
      </UAlert>
      <UProgress v-else-if="!data" />
      <template v-else>
        <UButton
          v-if="needsCurrency"
          to="/workspace/identity"
          label="Set Kitchen currency before recording expenses"
        />
        <UPageCard
          v-if="summary"
          :title="summary"
          :icon="spec.icon"
          variant="soft"
        />
        <UFieldGroup>
          <UInput v-model="date" aria-label="Service date" type="date" />
          <UButton
            label="Today"
            color="neutral"
            variant="outline"
            @click="date = localTime().slice(0, 10)"
          />
          <UButton
            label="All dates"
            color="neutral"
            variant="outline"
            @click="date = ''"
          />
        </UFieldGroup>
        <UInput
          v-model="search"
          aria-label="Search entries"
          icon="i-lucide-search"
          placeholder="Search entries"
        />
        <UEmpty
          v-if="!rows.length"
          :icon="spec.icon"
          :title="search ? 'No matching entries' : 'No entries for this period'"
          :description="
            date ? 'Choose another date or view all dates.' : spec.description
          "
        />
        <UPageList divide>
          <UPageCard
            v-for="row in rows"
            :key="row.id"
            :title="row.subject"
            variant="ghost"
            :description="[row.detail, row.notes].filter(Boolean).join(' · ')"
          >
            <template #header>
              <UBadge color="neutral" variant="subtle"
                >{{ row.date }} · {{ row.time }}</UBadge
              >
              <UBadge
                :color="row.state === spec.states[0] ? 'warning' : 'primary'"
                >{{ row.state }}</UBadge
              >
            </template>
            <template #footer>
              <p v-if="spec.unit">
                {{ spec.unit }} ·
                {{
                  book === 'finance'
                    ? formatPrice(Number(row.quantity), data.currency)
                    : row.quantity
                }}
              </p>
              <UButton
                variant="outline"
                icon="i-lucide-pencil"
                :aria-label="`Edit ${row.subject}`"
                label="Edit"
                @click="begin(row)"
              />
            </template>
          </UPageCard>
        </UPageList>
        <UButton
          label="Refresh entries"
          icon="i-lucide-refresh-cw"
          variant="link"
          @click="refresh()"
        />
      </template>
    </UPageBody>
    <UModal
      v-model:open="open"
      :close="!saving"
      :title="draft?.revision ? 'Edit entry' : spec.action"
      :dismissible="!saving"
    >
      <template #body>
        <UForm v-if="draft" :state="draft" :disabled="saving" @submit="submit">
          <UPageBody>
            <UFormField :label="spec.subject" required>
              <UInput
                v-model="draft.subject"
                autofocus
                required
                maxlength="120"
                :readonly="locked"
              />
            </UFormField>
            <UFormField :label="spec.detail" required>
              <UInput
                v-model="draft.detail"
                required
                maxlength="160"
                :readonly="locked"
              />
            </UFormField>
            <UFormField label="Service date" required>
              <UInput
                v-model="draft.date"
                type="date"
                required
                :readonly="locked"
              />
            </UFormField>
            <UFormField label="Time" required>
              <UInput
                v-model="draft.time"
                type="time"
                required
                :readonly="locked"
              />
            </UFormField>
            <UFormField
              v-if="spec.unit"
              :label="
                book === 'finance' ? 'Amount · ' + data?.currency : spec.unit
              "
              required
            >
              <UInput
                v-model="draft.quantity"
                inputmode="decimal"
                required
                maxlength="16"
                :readonly="locked"
              />
            </UFormField>
            <UFormField label="Status"
              ><USelect v-model="draft.state" :items="spec.states"
            /></UFormField>
            <UFormField
              :label="
                book === 'safety' ? 'Corrective action or notes' : 'Notes'
              "
            >
              <UTextarea v-model="draft.notes" maxlength="1000" />
            </UFormField>
            <UAlert v-if="failure" color="error" :title="failure" />
            <UButton type="submit" :loading="saving" label="Save entry" block />
          </UPageBody>
        </UForm>
      </template>
    </UModal>
  </UPage>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'
import {
  shiftBooks,
  type ShiftBook,
  type ShiftEntry,
} from '../shared/shift.model'

const props = defineProps<{ book: ShiftBook }>()
const spec = computed(() => shiftBooks[props.book])
const { kitchenId } = useKitchenWorkspace()
const { data, error, refresh, save, key } = useKitchenShift(kitchenId)
const toast = useToast()
const selectedDate = useRoute().query.date
const date = ref(
  typeof selectedDate === 'string' ? selectedDate : localTime().slice(0, 10)
)
const search = ref('')
const draft = ref<ShiftEntry>()
const open = ref(false)
const saving = ref(false)
const failure = ref('')
const locked = computed(
  () => props.book === 'safety' && !!draft.value?.revision
)
const needsCurrency = computed(
  () => props.book === 'finance' && !data.value?.currency
)
const rows = computed(() =>
  (data.value?.entries ?? [])
    .filter(
      (row) =>
        row.book === props.book &&
        (!date.value || row.date === date.value) &&
        [row.subject, row.detail, row.notes, row.state]
          .join(' ')
          .toLowerCase()
          .includes(search.value.trim().toLowerCase())
    )
    .sort(
      (a, b) => b.date.localeCompare(a.date) || a.time.localeCompare(b.time)
    )
)
const summary = computed(() => {
  if (!rows.value.length) return ''
  if (props.book === 'bookings') {
    const covers = rows.value.reduce(
      (total, row) =>
        total + (row.state === 'Cancelled' ? 0 : Number(row.quantity)),
      0
    )
    const arrivals = rows.value.filter(
      (row) => row.state === 'Confirmed'
    ).length
    return `${covers} ${covers === 1 ? 'cover' : 'covers'} · ${arrivals} ${arrivals === 1 ? 'arrival' : 'arrivals'} due`
  }
  if (props.book === 'finance') {
    const total = (state: string) =>
      formatPrice(
        rows.value
          .filter((row) => row.state === state)
          .reduce(
            (sum, row) => sum + Math.round(Number(row.quantity) * 100),
            0
          ) / 100,
        data.value?.currency
      )
    return `${total('Due')} due · ${total('Paid')} paid`
  }
  return spec.value.states
    .flatMap((state) => {
      const count = rows.value.filter((row) => row.state === state).length
      return count ? [`${count} ${state.toLowerCase()}`] : []
    })
    .join(' · ')
})

function localTime() {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString()
}

watch(
  key,
  () => {
    open.value = false
    draft.value = undefined
    search.value = ''
  },
  { flush: 'sync' }
)

function begin(entry?: ShiftEntry) {
  const now = localTime()
  draft.value = entry
    ? { ...entry }
    : {
        id: crypto.randomUUID(),
        book: props.book,
        date: date.value || now.slice(0, 10),
        time: now.slice(11, 16),
        subject: '',
        detail: '',
        quantity: '',
        state: spec.value.states[0]!,
        notes: '',
        revision: 0,
      }
  failure.value = ''
  open.value = true
}

async function submit() {
  const entry = draft.value
  if (!entry || saving.value) return
  saving.value = true
  failure.value = ''
  try {
    if (
      await save({
        ...entry,
        quantity: entry.quantity.trim().replace(',', '.'),
      })
    ) {
      date.value = entry.date
      search.value = ''
      open.value = false
      toast.add({ title: 'Entry saved' })
    }
  } catch (cause) {
    const response = cause as { data?: { statusMessage?: string } }
    failure.value =
      response.data?.statusMessage ||
      'Could not save this entry. Refresh and try again.'
  } finally {
    saving.value = false
  }
}
</script>
