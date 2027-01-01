<!-- packages/extensions/fireux-kitchens/entities/Item/components/Form.vue -->
<template>
  <UForm class="workspace-form item-form" :state="fields" @submit="save">
    <UFormField label="Name" name="name" required>
      <UInput v-model="fields.name" class="field" size="xl" color="neutral" :disabled="saving" required autofocus>
        <template #trailing>
          <UAvatar v-if="fields.name.trim()" :src="item?.image" :alt="fields.name" size="sm" aria-hidden="true" />
        </template>
      </UInput>
    </UFormField>
    <KitchenItemPhoto v-if="item" ref="photo" :item="item" :disabled="saving" />
    <UFormField label="Description" name="description" hint="Optional">
      <UTextarea v-model="fields.description" class="field" size="xl" color="neutral" :disabled="saving" :rows="3" :maxrows="8" autoresize />
    </UFormField>
    <fieldset :disabled="saving">
      <legend>Category{{ !item ? ' (required)' : '' }}</legend>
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
    <USwitch v-if="item" v-model="fields.available" size="xl" label="Available"
      description="Turning this off marks the item sold out on every menu that uses it." :disabled="saving" />
    <UAlert v-if="error" color="error" :title="error" />
    <div class="workspace-actions">
      <UButton type="submit" :icon="item ? 'i-lucide-check' : 'i-lucide-plus'" size="xl" color="neutral" :label="item ? 'Save' : 'Create item'" :loading="saving" :disabled="!canSave" />
      <UButton type="button" size="xl" label="Cancel" variant="outline" color="neutral" :disabled="saving" @click="emit('close')" />
    </div>
  </UForm>
</template>

<script setup lang="ts">
import { itemCategories, type ItemRead, type ItemUpdate, type ItemCreate } from '../shared/item.model'

const props = defineProps<
  | { item?: never; submit: (fields: ItemCreate, signal: AbortSignal) => Promise<unknown> }
  | { item: ItemRead; submit: (changes: ItemUpdate, signal: AbortSignal) => Promise<unknown> }
>()

const emit = defineEmits<{ close: [] }>()
const initial = {
  name: props.item?.name ?? '',
  description: props.item?.description ?? '',
  category: props.item?.category,
  available: props.item?.available ?? true,
}
const fields = reactive({ ...initial })
const changes = computed<ItemUpdate>(() => ({
  ...(fields.name.trim() !== initial.name.trim() && { name: fields.name.trim() }),
  ...(fields.description.trim() !== initial.description.trim() && { description: fields.description.trim() }),
  ...(fields.available !== initial.available && { available: fields.available }),
  ...(fields.category !== initial.category && { category: fields.category }),
}))
const photo = useTemplateRef('photo')
const canSave = computed((): boolean => !!fields.name.trim() && !photo.value?.pending &&
  (props.item ? photo.value?.dirty || Object.keys(changes.value).length > 0 : !!fields.category))
const saving = ref(false)
defineExpose({ saving })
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
    if (props.item) await props.submit({ ...changes.value, photo: photo.value?.change() }, signal)
    else if (category) await props.submit({ name, description, category }, signal)
    if (!signal.aborted) emit('close')
  } catch (cause) {
    const status = cause instanceof Error && 'statusCode' in cause && cause.statusCode
    if (status === 409) error.value = 'This item has changed. Reload before editing it again.'
    else if (status === 503 && photo.value?.dirty) error.value = 'Photo storage is unavailable. Undo the photo change to save other edits.'
    else error.value = 'Could not save the Item. Please try again.'
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.item-form { gap: calc(5 * var(--spacing)); }
.field :deep(:is(input, textarea)), .workspace-actions button {
  min-block-size: calc(11 * var(--spacing));
  font-size: var(--text-base);
}
.workspace-actions button { justify-content: center; flex: 1 1 auto; }
.item-form > .workspace-actions { border-top: 1px solid var(--ui-border); padding-top: 1rem; }
legend { margin-block-end: calc(2 * var(--spacing)); font-size: var(--text-sm); font-weight: var(--font-weight-medium); }
</style>
