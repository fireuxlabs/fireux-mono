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
const props = defineProps<{ joinApp: () => Promise<void>; submitting: boolean }>()
const error = ref('')

async function join() {
  if (props.submitting) return
  error.value = ''

  try {
    await props.joinApp()
  } catch (cause) {
    const response = cause as { statusCode?: number } | null
    error.value = response?.statusCode === 403
      ? 'Create a FireUX profile before joining.'
      : 'Could not join this app. Please try again.'
  }
}
</script>
