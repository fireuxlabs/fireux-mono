<!-- packages/extensions/fireux-portfolios/entities/Portfolio/components/Workspace/Create.vue -->
<template>
  <UCard class="workspace-sheet">
    <div class="workspace-stack">
      <h1 class="workspace-new">Create a portfolio</h1>
      <UForm class="workspace-fields" :disabled="loading" :state="form" :validate="validate" @submit="emit('submit', { ...form })">
        <UFormField label="Name" name="name" required :help="`Up to ${entityNameLimit} characters`">
          <UInput v-model="form.name" class="workspace-input" size="xl" color="neutral" :maxlength="entityNameLimit" />
        </UFormField>
        <UFormField label="Description" hint="Optional" name="description">
          <UTextarea v-model="form.description" class="workspace-input" size="xl" color="neutral" :rows="4" :maxlength="entityDescriptionLimit" />
        </UFormField>
        <div class="workspace-buttons">
          <UButton type="submit" color="neutral" size="xl" icon="i-lucide-plus" :loading="loading" label="Create portfolio" />
        </div>
      </UForm>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import type { PortfolioCreate } from '../../shared/portfolio.model'

defineProps<{ loading: boolean }>()
const emit = defineEmits<{ submit: [input: Required<PortfolioCreate>] }>()
const form = reactive({ name: '', description: '' })

function validate(state: typeof form) {
  const result = readEntityFields(state)
  return 'error' in result ? [{ name: 'name', message: result.error }] : []
}
</script>
