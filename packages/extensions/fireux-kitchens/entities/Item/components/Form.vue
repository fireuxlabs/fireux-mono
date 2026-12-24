<!-- packages/extensions/fireux-kitchens/entities/Item/components/Form.vue -->
<template>
  <UForm class="workspace-form" :state="fields" @submit="save">
    <UFormField label="Name" name="name" required>
      <UInput v-model="fields.name" class="field" size="xl" :disabled="saving" required autofocus />
    </UFormField>
    <UFormField label="Description" name="description">
      <UTextarea v-model="fields.description" class="field" size="xl" :disabled="saving" autoresize />
    </UFormField>
    <fieldset :disabled="saving">
      <legend>Category</legend>
      <div class="workspace-actions">
        <UButton
          v-for="{ value } in itemCategories" :key="value" type="button" size="xl" color="neutral"
          :variant="fields.category === value ? 'soft' : 'outline'" :aria-pressed="fields.category === value"
          @click="fields.category = value"
        >
          <KitchenItemCategory :category="value" :checked="fields.category === value" />
        </UButton>
      </div>
    </fieldset>
    <USwitch v-if="item" v-model="fields.available" label="Available on all Menus" :disabled="saving" />
    <UAlert v-if="error" color="error" :title="error" />
    <div class="workspace-actions">
      <UButton type="submit" size="xl" color="neutral" :label="item ? 'Save' : 'Create Item'" :loading="saving" :disabled="!canSave" />
      <UButton size="xl" label="Cancel" variant="outline" color="neutral" :disabled="saving" @click="emit('close')" />
    </div>
  </UForm>
</template>

<script setup lang="ts">
import { itemCategories, type KitchenItem, type KitchenItemChanges, type KitchenItemFields } from '../shared/item.model'

const props = defineProps<
  | { item?: never; submit: (fields: KitchenItemFields, signal: AbortSignal) => Promise<unknown> }
  | { item: KitchenItem; submit: (changes: KitchenItemChanges, signal: AbortSignal) => Promise<unknown> }
>()

const emit = defineEmits<{ close: [] }>()
const initial = {
  name: props.item?.name ?? '',
  description: props.item?.description ?? '',
  category: props.item?.category,
  available: props.item?.available ?? true,
}
const fields = reactive({ ...initial })
const changes = computed<KitchenItemChanges>(() => ({
  ...(fields.name.trim() !== initial.name.trim() && { name: fields.name.trim() }),
  ...(fields.description.trim() !== initial.description.trim() && { description: fields.description.trim() }),
  ...(fields.available !== initial.available && { available: fields.available }),
  ...(fields.category !== initial.category && { category: fields.category }),
}))
const canSave = computed(() => !!fields.name.trim() &&
  (props.item ? Object.keys(changes.value).length > 0 : !!fields.category))
const saving = ref(false)
const error = ref('')
const controller = new AbortController()
onScopeDispose(() => controller.abort())

async function save() {
  if (saving.value || !canSave.value) return
  saving.value = true
  error.value = ''
  const { signal } = controller
  try {
    const { name, description, category } = fields
    if (props.item) await props.submit(changes.value, signal)
    else await props.submit({ name, description, category }, signal)
    if (!signal.aborted) emit('close')
  } catch {
    error.value = 'Could not save the Item. Please try again.'
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
fieldset button { min-height: 2.5rem; }
legend, p { font-size: .875rem; color: var(--ui-text-toned); }
legend { margin-bottom: .4rem; font-weight: 500; }
</style>
