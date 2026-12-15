<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Form.vue -->
<template>
  <UForm :state="fields" @submit="save">
    <UPageBody>
      <UFormField label="Name" name="name" required>
        <UInput v-model="fields.name" :disabled="saving" required />
      </UFormField>
      <UFormField label="Category" name="category" :required="!item">
        <USelect
          v-model="fields.category"
          :items="[...itemCategories]"
          :content="{ position: 'item-aligned' }"
          :placeholder="item ? 'Uncategorised' : 'Choose category'"
          :disabled="saving"
        />
      </UFormField>
      <p v-if="fields.category && fields.category !== item?.category">
        Saving updates matching default Menus immediately, including published Menus.
      </p>
      <UFormField label="Description" name="description">
        <UTextarea v-model="fields.description" :disabled="saving" />
      </UFormField>
      <UAlert v-if="error" color="error" :title="error" />
      <UButton type="submit" :label="label" :loading="saving" :disabled="!canSave" />
    </UPageBody>
  </UForm>
</template>

<script setup lang="ts">
import { itemCategories, type KitchenItemFields } from '../shared/item.model'

const props = defineProps<{
  item?: KitchenItemFields
  label: string
  submit: (fields: KitchenItemFields, signal: AbortSignal) => Promise<unknown>
}>()

const fields = reactive<KitchenItemFields>({
  name: props.item?.name ?? '',
  description: props.item?.description ?? '',
  category: props.item?.category,
})
const canSave = computed(() => !!fields.name.trim() && (!!props.item || !!fields.category))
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
    await props.submit({ ...fields }, controller.signal)
    if (!controller.signal.aborted) toast.add({ title: 'Changes saved', duration: 1800 })
  } catch {
    if (!controller.signal.aborted) error.value = 'Could not save the Item.'
  } finally {
    request = undefined
    saving.value = false
  }
}
</script>
