<!-- packages/extensions/fireux-team/entities/TeamMember/components/Form.vue -->
<template>
  <UForm class="fields" :state="draft" :disabled="saving" @submit="save">
    <UFormField label="Name" name="name" required>
      <UInput v-model="draft.name" color="neutral" size="xl" required autofocus />
    </UFormField>
    <UFormField label="Work role" name="work_role" hint="Optional" help="Describes their work. This does not grant account access.">
      <UInput v-model="draft.work_role" color="neutral" size="xl" />
    </UFormField>
    <UAlert v-if="error" color="error" :title="error" />
    <div class="actions">
      <UButton type="button" color="neutral" size="xl" variant="outline" label="Cancel" :disabled="saving" @click="$emit('close')" />
      <UButton type="submit" color="neutral" size="xl" :label="member ? 'Save' : 'Add member'" :disabled="!draft.name.trim()" :loading="saving" />
    </div>
  </UForm>
</template>

<script setup lang="ts">
import type { TeamMemberCreate, TeamMemberRead } from '../shared/team-member.model'

const { member, submit } = defineProps<{
  member?: TeamMemberRead
  submit: (fields: TeamMemberCreate, signal: AbortSignal) => Promise<void>
}>()
const emit = defineEmits<{ close: [] }>()
const draft = reactive({ name: member?.name ?? '', work_role: member?.work_role ?? '' })
const saving = ref(false)
const error = ref('')
const controller = new AbortController()
onBeforeUnmount(() => controller.abort())
defineExpose({ saving })

async function save() {
  if (saving.value || !draft.name.trim()) return
  saving.value = true
  error.value = ''
  try {
    const work_role = draft.work_role.trim()
    await submit({ name: draft.name.trim(), ...(work_role && { work_role }) }, controller.signal)
    if (!controller.signal.aborted) emit('close')
  } catch {
    error.value = 'Could not save this team member.'
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.fields { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; }
.fields :deep([data-slot="container"] > *) { width: 100%; }
.actions { display: flex; flex-wrap: wrap; gap: .75rem; }
</style>
