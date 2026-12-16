<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Form.vue -->
<template>
  <UForm class="workspace-form" :state="fields" @submit="save" @keydown.esc="item && !saving && emit('close')">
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
    <p v-if="fields.category && fields.category !== initial.category">
      Saving updates matching default Menus immediately, including published Menus.
    </p>
    <UAlert v-if="error" color="error" :title="error" />
    <div class="workspace-actions">
      <UButton type="submit" size="xl" color="neutral" :label="label" :loading="saving" :disabled="!canSave" />
      <UButton v-if="item" size="xl" label="Cancel" variant="outline" color="neutral" :disabled="saving" @click="emit('close')" />
    </div>
  </UForm>
</template>

<script setup lang="ts">
import { itemCategories, type KitchenItemChanges, type KitchenItemFields } from '../shared/item.model'

const props = defineProps<{ label: string } & (
  | { item?: never; submit: (fields: KitchenItemFields, signal: AbortSignal) => Promise<unknown> }
  | { item: KitchenItemFields; submit: (changes: KitchenItemChanges, signal: AbortSignal) => Promise<unknown> }
)>()

const emit = defineEmits<{ close: [] }>()
const initial = {
  name: props.item?.name ?? '',
  description: props.item?.description ?? '',
  category: props.item?.category,
}
const fields = reactive({ ...initial })
const changes = computed<KitchenItemChanges>(() => ({
  ...(fields.name.trim() !== initial.name.trim() && { name: fields.name.trim() }),
  ...(fields.description.trim() !== initial.description.trim() && { description: fields.description.trim() }),
  ...(fields.category !== initial.category && { category: fields.category }),
}))
const canSave = computed(() => !!fields.name.trim() &&
  (props.item ? Object.keys(changes.value).length > 0 : !!fields.category))
const toast = useToast()
const saving = ref(false)
const error = ref('')
let request: AbortController | undefined

onScopeDispose(() => request?.abort())

async function save() {
  if (saving.value || !canSave.value) return
  const controller = new AbortController()
  request = controller
  saving.value = true
  error.value = ''
  try {
    if (props.item) await props.submit(changes.value, controller.signal)
    else await props.submit({ ...fields }, controller.signal)
    if (!controller.signal.aborted) {
      toast.add({ title: 'Changes saved', duration: 1800 })
      emit('close')
    }
  } catch {
    if (!controller.signal.aborted) error.value = 'Could not save the Item.'
  } finally {
    request = undefined
    saving.value = false
  }
}
</script>

<style scoped>
fieldset button { min-height: 2.5rem; }
legend, p { font-size: .875rem; color: var(--ui-text-toned); }
legend { margin-bottom: .4rem; font-weight: 500; }
</style>
