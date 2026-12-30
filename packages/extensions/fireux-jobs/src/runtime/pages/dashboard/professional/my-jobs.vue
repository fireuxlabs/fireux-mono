<!-- packages/extensions/fireux-jobs/src/runtime/pages/dashboard/professional/my-jobs.vue -->
<template>
  <UDashboardPanel id="dashboard-professional-my-work">
    <template #header>
      <FireLayoutsDashboardNavbar title="Applications" />
    </template>

    <template #body>
      <UAlert
        icon="i-lucide-briefcase"
        color="neutral"
        title="Applications"
        description="Track applications and employer offers."
      />

      <UAlert
        v-if="errorMessage"
        color="error"
        variant="soft"
        title="Applications unavailable"
        :description="errorMessage"
      />

      <FireState v-if="pending" outcome="pending" />

      <UAlert
        v-else-if="!items.length && !errorMessage"
        color="neutral"
        variant="soft"
        icon="i-lucide-inbox"
        title="No applications yet"
        description="Browse open jobs and apply when you find the right role."
      >
        <template #actions>
          <UButton to="/jobs" color="neutral" variant="soft">
            Browse jobs
          </UButton>
        </template>
      </UAlert>

      <UPageGrid v-else>
        <UCard v-for="item in items" :key="item.application.id">
          <template #header>
            <div class="card__header">
              <div>
                <NuxtLink :to="`/jobs/${item.job.id}`">
                  {{ item.job.title }}
                </NuxtLink>
                <p>
                  {{ contractLabel(item.job.contract_type) }}
                </p>
              </div>
              <UBadge color="neutral" variant="soft">
                {{ statusLabel(item.application.status) }}
              </UBadge>
            </div>
          </template>

          <p v-if="item.application.message" class="whitespace-pre-line">
            {{ item.application.message }}
          </p>

          <UAlert
            v-if="item.application.status === 'offered'"
            color="primary"
            variant="soft"
            title="The employer has made an offer"
          />

          <div v-if="['submitted', 'offered'].includes(item.application.status)">
            <UButton
              size="sm"
              color="neutral"
              variant="soft"
              :loading="busyId === item.application.id"
              @click="act(item.application.id, 'withdraw')"
            >
              Withdraw application
            </UButton>
          </div>
        </UCard>
      </UPageGrid>
    </template>
  </UDashboardPanel>
</template>

<script setup lang="ts">
import { useAsyncData } from 'nuxt/app'
import { useAuth } from 'fireux-core/runtime/composables/fireux/firebase/useAuth'
import { onMounted, ref, watch } from 'vue'
import {
  fetchJobApplications,
  useJobHiringCommands,
} from '../../../job/composables/hiring/jobHiringClient'
import type { JobApplicationAction } from '../../../job/models/job-application.model.ts'
import type { JobApplicationView } from '../../../job/models/job-hiring.model.ts'

const items = ref<JobApplicationView[]>([])
const pending = ref(true)
const { mutateJobApplicationRequest, captureIntent, scopeEpoch } =
  useJobHiringCommands()
const busyId = ref('')
const errorMessage = ref('')
watch(
  scopeEpoch,
  () => {
    busyId.value = ''
    errorMessage.value = ''
  },
  { flush: 'sync' }
)

function label(value: string): string {
  return value
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase())
}

const statusLabel = label
const contractLabel = label

function requestError(error: unknown): string {
  if (!error || typeof error !== 'object') return 'Please try again.'
  const candidate = error as {
    data?: { statusMessage?: unknown; message?: unknown }
    statusMessage?: unknown
    message?: unknown
  }
  return String(
    candidate.data?.statusMessage ??
      candidate.statusMessage ??
      candidate.data?.message ??
      candidate.message ??
      'Please try again.'
  )
}

const { currentUser: liveUser } = useAuth()
const liveApplications = useAsyncData(
  computed(() => `job-applications:candidate:${liveUser.value?.uid || ''}`),
  async (_nuxtApp, { signal }) => {
    const fetchRead = $fetch.create({ signal, cache: 'no-store' })
    return fetchJobApplications('candidate', fetchRead)
  },
  { server: false }
)
watch(liveApplications.data, (value) => {
  items.value = value?.items || []
})
watch(liveApplications.error, (value) => {
  if (value) errorMessage.value = requestError(value)
})

async function load() {
  const isCurrent = captureIntent()
  pending.value = true
  errorMessage.value = ''
  try {
    await liveApplications.refresh()
    if (!isCurrent()) return
    if (liveApplications.error.value) throw liveApplications.error.value
    items.value = liveApplications.data.value?.items || []
  } catch (error) {
    if (isCurrent()) errorMessage.value = requestError(error)
  } finally {
    if (isCurrent()) pending.value = false
  }
}

async function act(id: string, action: JobApplicationAction) {
  if (busyId.value) return
  const isCurrent = captureIntent()
  busyId.value = id
  errorMessage.value = ''
  try {
    await mutateJobApplicationRequest(id, { action })
    if (isCurrent()) await load()
  } catch (error) {
    if (isCurrent()) errorMessage.value = requestError(error)
  } finally {
    if (isCurrent()) busyId.value = ''
  }
}

onMounted(load)

definePageMeta({
  layout: 'dashboard',
  nav: {
    visibility: { modules: ['fireux-jobs'], profiles: ['professional'] },
    key: 'dashboard-professional-my-work',
    label: 'Applications',
    icon: 'i-lucide-briefcase-business',
    position: 'middle',
    desktop: false,
    mobile: false,
    group: 'professional',
    profileId: 'professional',
  },
  requiresAuth: true,
})
</script>
