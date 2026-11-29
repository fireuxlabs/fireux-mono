<template>
  <UPageCard as="section" description="Join with your FireUX profile.">
    <template #title><h2>App membership</h2></template>
    <template v-if="error" #body>
      <UAlert role="alert" color="error" variant="subtle" :title="error" />
    </template>
    <template #footer>
      <UButton label="Join this app" :loading="submitting" @click="join" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { InternalApi } from 'nitropack/types'

const emit = defineEmits<{ created: [membership: InternalApi['/api/app-user/create']['post']] }>()

const session = useAuth()
const submitting = ref(false)
const error = ref('')
let request: AbortController | undefined

watch(() => session?.user.value, () => request?.abort(), { flush: 'sync' })
onScopeDispose(() => request?.abort())

async function join() {
  const user = session?.user.value
  if (!session?.ready.value || !user || submitting.value) return

  const controller = new AbortController()
  const { signal } = controller
  request = controller
  submitting.value = true
  error.value = ''

  try {
    const token = await user.getIdToken()
    if (signal.aborted) return

    const membership = await $fetch('/api/app-user/create', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      retry: 0,
      signal,
    })
    if (!signal.aborted) emit('created', membership)
  } catch (cause) {
    if (signal.aborted) return

    const response = cause as { statusCode?: number } | null
    error.value = response?.statusCode === 403
      ? 'Create a FireUX profile before joining.'
      : 'Could not join this app. Please try again.'
  } finally {
    request = undefined
    submitting.value = false
  }
}
</script>
